"use client";

import { IOauthUserData, IProdoctInformation } from "@/.next/types/api";
import { IConfirmFormValues } from "@/.next/types/form";
import ActionButton from "@/components/ActionButton/ActionButton";
import CheckboxAgreement from "@/components/CheckboxAgreement/CheckboxAgreement";
import CheckNationalCodeModal from "@/components/CheckNationalCodeModal/CheckNationalCodeModal";
import CustomRadioGroup from "@/components/CustomRadioGroup/CustomRadioGroup";
import InfoItemList from "@/components/InfoItemsList/InfoItemsList";
import Notification from "@/components/Notification/Notification";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useAuthStore } from "@/stores/useAuthStore";
import { useUserStore } from "@/stores/useStore";
import { useDisclosure } from "@heroui/modal";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import LoadingPage from "./loading";
import { API_ENDPOINTS_PAYMENT, radioOptions } from "./meta/constants";
import { buildInfoItems } from "./meta/utils";

const PaymentMethod = () => {
  const router = useRouter();

  const createUser = useUserStore((state) => state.createUserData) as IOauthUserData | null;
  const divarAcessToken = createUser?.data?.access_token;

  const { loading, loadToken, accessToken } = useAuthStore();

  useEffect(() => {
    loadToken();
  }, [loadToken]);

  const { orderId } = useParams();

  const hasFetched = useRef(false);

  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const {
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<IConfirmFormValues>({
    defaultValues: {
      paymentMethod: "",
      agree: false,
    },
  });

  const {
    fetch,
    loading: getDealLoading,
    error: getOrderError,
    data: dealInformation,
  } = useDataGetter<IProdoctInformation>({
    url: API_ENDPOINTS_PAYMENT.getPayment,
    token: accessToken ?? undefined,
  });

  const { fee, phoneNumber, totalPrice, productTitle, isCustomer, paymentAmount, paymentPublicId, id, isOwner, status } =
    dealInformation?.data ?? {};

  useEffect(() => {
    if (!hasFetched.current && orderId && !loading) {
      hasFetched.current = true;
      fetch({ urlParams: orderId });
    }
  }, [orderId, loading]);

  const infoItems = buildInfoItems({
    productTitle,
    phoneNumber,
    paymentAmount,
    fee,
  });

  const { fetch: fetchChat, error: errorChat } = useDataGetter({
    //TODO
    url: API_ENDPOINTS_PAYMENT.paymentNotify,
    token: accessToken ?? undefined, //TODO
    data: {
      token: divarAcessToken,
      paymentId: id,
      paymentPublicId,
    },
  });

  const { fetch: fetchCoding, error: codingError } = useDataGetter({
    url: API_ENDPOINTS_PAYMENT.checkNationalCoding,
    token: accessToken ?? undefined,
  });

  const selectedPaymentMethod = watch("paymentMethod");

  const submitButtonText = isOwner && selectedPaymentMethod === "confirm" ? "تایید و ارسال پیام" : "تایید";

  const filteredOptions = radioOptions.map((option) => ({
    ...option,
    disabled: !isCustomer || (option.value === "confirm" && !isOwner),
  }));

  const { fetch: zarinpalFetch, error: zarinpalError } = useDataGetter({
    url: API_ENDPOINTS_PAYMENT.initilizeZarinpal,
    token: accessToken ?? undefined,
  });

  const onSubmit = async (values: IConfirmFormValues) => {
    let result;
    const shouldCallFetchChat = (isOwner && values.paymentMethod === "confirm") || !isCustomer;

    if (shouldCallFetchChat) {
      result = await fetchChat();
    } else {
      let codingBody: any = {};

      if (isCustomer) {
        codingBody = {
          teamAndConditionCustomer: values.agree,
        };
      } else {
        codingBody = {
          teamAndConditionSalesMan: values.agree,
        };
      }
      result = await fetchCoding({ data: codingBody });
    }
    if (result.data.data === true) {
      const zarinpalResult = await zarinpalFetch({
        data: { paymentId: id },
      });

      const paymentUrl = zarinpalResult?.data?.data?.paymentUrl;
      if (paymentUrl) {
        window.location.href = paymentUrl;
      }
      return;
    }
    onOpen();
  };
  return (
    <>
      {getDealLoading ? (
        <LoadingPage />
      ) : (
        <main className="payment-method main-container">
          <form className="flex flex-col flex-1" onSubmit={handleSubmit(onSubmit)}>
            {getOrderError && <Notification title={getOrderError} color="danger" fixed />}
            {codingError && <Notification title={codingError} color="danger" fixed />}
            {errorChat && <Notification title={errorChat} color="danger" fixed />}
            {zarinpalError && <Notification title={zarinpalError} color="danger" fixed />}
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
            <CheckNationalCodeModal onOpenChange={onOpenChange} isOpen={isOpen} phoneNumber={phoneNumber} />
            <section className="sticky-footer">
              <ActionButton
                buttons={[
                  {
                    text: "ویرایش",
                    colorType: "back",
                    onClick: () => router.push(`/price-confirm-edit/${paymentPublicId}`),
                  },
                  {
                    text: submitButtonText,
                    type: "submit",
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
