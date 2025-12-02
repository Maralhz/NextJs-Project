"use client";

import { IProdoctInformation } from "@/.next/types/api";
import { IConfirmFormValues } from "@/.next/types/form";
import ActionButton from "@/components/ActionButton/ActionButton";
import CheckboxAgreement from "@/components/CheckboxAgreement/CheckboxAgreement";
import CheckNationalCodeModal from "@/components/CheckNationalCodeModal/CheckNationalCodeModal";
import CustomRadioGroup from "@/components/CustomRadioGroup/CustomRadioGroup";
import InfoItemList from "@/components/InfoItemsList/InfoItemsList";
import Notification from "@/components/Notification/Notification";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useAuthStore } from "@/stores/useAuthStore";
import { useDivarAuthStore } from "@/stores/useDivarAuthStore";
import { useDisclosure } from "@heroui/modal";
import { addToast } from "@heroui/react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import LoadingPage from "./loading";
import { API_ENDPOINTS_PAYMENT, radioOptions } from "./meta/constants";
import { buildInfoItems } from "./meta/utils";

const PaymentMethod = () => {
  const router = useRouter();

  const { orderId } = useParams();

  const hasFetched = useRef(false);
  // ----------- MODAL ------------------
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  // -----------ACCESS TOKEN ---------
  const { accessToken: divarAccessToken, loadToken: loadDivarToken, loading: divarTokenLoading } = useDivarAuthStore();

  const { loading, loadToken, accessToken } = useAuthStore();

  useEffect(() => {
    loadToken();
    loadDivarToken();
  }, [loadToken, loadDivarToken]);

  // --------------FORM---------------
  const {
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<IConfirmFormValues>({
    defaultValues: {
      paymentMethod: "",
      agree: false,
    },
  });

  // ---------- FETCH -------------
  const {
    fetch,
    loading: getDealLoading,
    error: getOrderError,
    data: dealInformation,
  } = useDataGetter<IProdoctInformation>({
    url: API_ENDPOINTS_PAYMENT.getPayment,
    token: accessToken,
  });

  const {
    fee,
    phoneNumber,
    totalPrice,
    productTitle,
    isCustomer,
    paymentAmount,
    paymentPublicId,
    id,
    isOwner,
    status,
    hasEdit,
    submitDisabled,
    isPaidPending,
    termAndCondition,
  } = dealInformation?.data ?? {};

  useEffect(() => {
    if (termAndCondition !== undefined) {
      setValue("agree", termAndCondition);
    }
  }, [termAndCondition, setValue]);

  useEffect(() => {
    if (!hasFetched.current && orderId && !loading && !divarTokenLoading) {
      hasFetched.current = true;
      fetch({ urlParams: orderId });
    }
  }, [orderId, loading, divarTokenLoading]);

  const infoItems = buildInfoItems({
    productTitle,
    phoneNumber,
    paymentAmount,
    fee,
  });

  const { fetch: fetchChat, error: errorChat } = useDataGetter({
    url: API_ENDPOINTS_PAYMENT.paymentNotify,
    token: accessToken,
    data: {
      token: divarAccessToken,
      paymentId: id,
      paymentPublicId,
    },
  });

  const { fetch: fetchSalesmanChat, error: salesmanChatError } = useDataGetter({
    url: API_ENDPOINTS_PAYMENT.sendNotificationChat,
    token: accessToken,
    data: {
      token: divarAccessToken,
      paymentId: id,
      paymentPublicId,
    },
  });

  const { fetch: fetchCoding, error: codingError } = useDataGetter({
    url: API_ENDPOINTS_PAYMENT.checkNationalCoding,
    token: accessToken,
  });

  const { fetch: zarinpalFetch, error: zarinpalError } = useDataGetter({
    url: API_ENDPOINTS_PAYMENT.initilizeZarinpal,
    token: accessToken,
  });

  // --------------------------------------
  const selectedPaymentMethod = watch("paymentMethod");

  const confirmSelected = selectedPaymentMethod === "confirm";

  const submitButtonText = status ? status : isOwner && confirmSelected ? "تایید و ارسال پیام" : !submitDisabled ? "تایید" : "تایید";

  const filteredOptions = radioOptions.map((option) => ({
    ...option,
    disabled: (option.value === "confirm" && (!isOwner || isPaidPending)) || !isCustomer || (isCustomer && submitDisabled),
  }));
  // ------------ TOAST -------------
  const allErrors = [getOrderError, codingError, errorChat, zarinpalError, salesmanChatError].filter(Boolean);

  useEffect(() => {
    allErrors.forEach((err) => {
      addToast({ title: err, color: "danger" });
    });
  }, [getOrderError, codingError, errorChat, zarinpalError, salesmanChatError]);
  // ------------ SUBMIT --------------------

  const handleBackToMainSite = () => {
    const externalUrl = new URL("https://open-platform-redirect.divar.ir/completion");
    window.location.href = externalUrl.toString();
  };

  const onSubmit = async (values: IConfirmFormValues) => {
    const { paymentMethod, agree } = values;

    const customerFetchChat = isOwner && paymentMethod === "confirm" && isCustomer;
    const salesmanFetchChat = isOwner && !isCustomer;

    if (customerFetchChat) {
      const { data, error } = await fetchChat();
      if (error) {
        addToast({
          title: error,
          color: "danger",
        });
        return;
      }
      if (data?.data === false) {
        addToast({
          title: data?.message,
          color: "danger",
        });
        return;
      }
      if (data?.data === true) {
        addToast({
          title: data?.message,
          color: "success",
        });
        handleBackToMainSite();
        return;
      }
    }
    if (salesmanFetchChat) {
      await fetchSalesmanChat();
      handleBackToMainSite();
      return;
    }
    let codingBody: any = {};

    if (isCustomer) {
      codingBody = {
        teamAndConditionCustomer: agree,
      };
    } else {
      codingBody = {
        teamAndConditionSalesMan: agree,
      };
    }
    const codingResult = await fetchCoding({ data: codingBody });

    if (codingResult?.data?.data === true) {
      const zarinpalResult = await zarinpalFetch({
        data: { paymentId: id },
      });
      addToast({
        title: codingResult?.data?.message,
        color: "success",
      });

      const paymentUrl = zarinpalResult?.data?.data?.paymentUrl;
      if (paymentUrl) {
        window.location.href = paymentUrl;
      }
      return;
    }
    onOpen();
  };

  const agree = watch("agree");

  return (
    <>
      {getDealLoading ? (
        <LoadingPage />
      ) : (
        <main className="payment-method main-container">
          <form className="flex flex-col flex-1" onSubmit={handleSubmit(onSubmit)}>
            <section className="deal-information flex-1 px-6">
              <InfoItemList items={infoItems} />
              <section className="price flex mt-10 flex-col">
                <h2 className="font-bold text-lg">مبلغ قابل پرداخت:</h2>
                <p className="font-extrabold text-4xl mt-4">{totalPrice !== undefined ? `${totalPrice.toLocaleString()} ریال` : ""}</p>
              </section>
              <Controller
                name="paymentMethod"
                control={control}
                rules={{
                  validate: (value) => {
                    // Skip validation if all options are disabled
                    const allDisabled = !isCustomer;
                    if (allDisabled) return true;
                    return value ? true : "لطفا یک گزینه را انتخاب کنید";
                  },
                }}
                render={({ field }) => (
                  <>
                    {/* Validation error outside RadioGroup */}
                    {(errors.agree || errors.paymentMethod) && (
                      <Notification
                        title={errors.paymentMethod ? errors.paymentMethod.message : errors.agree ? errors.agree.message : ""}
                        color="danger"
                      />
                    )}
                    {/* RadioGroup */}
                    <CustomRadioGroup
                      value={field.value}
                      onChange={field.onChange}
                      options={filteredOptions}
                      error={errors.paymentMethod?.message}
                    />
                  </>
                )}
              />
            </section>
            <Controller
              name="agree"
              control={control}
              rules={{ required: "لطفا  شرایط استفاده را بپذیرید!!" }}
              render={({ field }) => (
                <CheckboxAgreement
                  checked={field.value ?? false}
                  onChange={field.onChange}
                  label="شرایط استفاده از خدمات و حریم خصوصی پیش‌پال را می‌پذیرم."
                  error={errors.agree?.message}
                />
              )}
            />
            <CheckNationalCodeModal
              onOpenChange={onOpenChange}
              isOpen={isOpen}
              phoneNumber={phoneNumber}
              isCustomer={isCustomer}
              isAgreed={agree}
              zarinpalFetch={zarinpalFetch}
              paymentId={id}
              fetchCoding={fetchCoding}
            />
            <section className="sticky-footer">
              <ActionButton
                buttons={[
                  {
                    text: "ویرایش",
                    colorType: "back",
                    disabled: !(isOwner && hasEdit),
                    onClick: () => router.push(`/price-confirm-edit/${paymentPublicId}`),
                  },
                  {
                    text: submitButtonText,
                    type: "submit",
                    disabled: submitDisabled,
                  },
                ]}
              />
            </section>
          </form>
        </main>
      )}
    </>
  );
};

export default PaymentMethod;
