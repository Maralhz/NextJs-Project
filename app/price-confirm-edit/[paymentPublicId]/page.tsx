"use client";

import { ITokenData } from "@/.next/types/api";
import { IFormInput } from "@/.next/types/form";
import ActionButton from "@/components/ActionButton/ActionButton";
import Notification from "@/components/Notification/Notification";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useDataGetter } from "@/hooks/useDataGetter";
import { usePriceValidation } from "@/hooks/usePriceValidation";
import { useRialInput } from "@/hooks/useRialInput";
import { useAuthStore } from "@/stores/useAuthStore";
import { useUserStore } from "@/stores/useStore";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { API_ENDPOINTS } from "../../price-confirm/meta/constants";
import LoadingPage from "./loading";
import { PRICE_CONFIRM_EDIT_APIS } from "./meta/constants";
import { addToast } from "@heroui/react";

const PriceConfirmPage = () => {
  const orderUser = useUserStore((state) => state.divarUserData) as ITokenData | null;
  const productId = orderUser?.data?.productId;

  const { paymentPublicId } = useParams();

  const [showError, setShowError] = useState(false);

  const router = useRouter();
  // -----------ACCESS TOKEN ---------
  const { loading, loadToken, accessToken } = useAuthStore();

  useEffect(() => {
    loadToken();
  }, [loadToken]);

  // -----------FETCHING ---------
  const {
    fetch: getFetch,
    data: getData,
    error: getError,
  } = useDataGetter({
    url: PRICE_CONFIRM_EDIT_APIS.get(paymentPublicId),
    token: accessToken,
  });

  const { fetch: update, error: updateError } = useDataGetter({
    url: API_ENDPOINTS.update,
    token: accessToken,
  });

  useEffect(() => {
    if (!productId || loading) return;
    const fetchData = async () => {
      const { error } = await getFetch();
      if (error) {
        setShowError(true);
        return;
      }
    };
    fetchData();
  }, [paymentPublicId, productId, loading]);

  const { title: productTitle, price: productPrice } = getData?.data?.product ?? {};

  const paymentPrice = getData?.data?.payment?.paymentAmount;

  const paymentId = getData?.data?.payment?.id;

  useEffect(() => {
    if (paymentPrice !== undefined) {
      setValue("amount", paymentPrice);
    }
  }, [paymentPrice]);
  // -----------SUBMIT ---------
  const {
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<IFormInput>({
    defaultValues: {
      amount: 0,
      message: "",
    },
  });

  const onSubmit = async ({ amount: paymentAmount, message: description }: IFormInput) => {
    const { error, data } = await update({
      data: { paymentAmount, description, id: paymentId },
    });

    if (error) {
      setShowError(true);
      return;
    }
    const publicId = data?.data?.paymentPublicId;

    router.push(`/payment-method/${publicId}`);
  };

  const validateAmount = usePriceValidation(productPrice);

  const { handleRialInputChange, formatRial } = useRialInput();

  useEffect(() => {
    if (showError) {
      addToast({
        title: updateError || getError,
        color: "danger",
      });
    }
  }, [showError]);

  return (
    <>
      {loading ? (
        <LoadingPage />
      ) : (
        <main className="price-confirm main-container">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1">
            <div className="flex-1 px-6">
              <h1 className="flex flex-col p-4 w-full justify-around items-center text-md font-bold text-secondary my-4">
                <span className="mb-2 text-card-info">معامله برای:</span>
                <span className="">{productTitle}</span>
              </h1>
              <div className="flex flex-row text-center justify-between p-4 text-lg gap-4 font-bold">
                <p className="text-gray">مبلغ ذکر شده در آگهی:</p>
                <p className="text-secondary-foreground">{productPrice ? `${productPrice.toLocaleString("en-US")} ریال` : "-"}</p>
              </div>
              <div className="px-4 my-5">
                <ActionButton
                  smallSize
                  buttons={[
                    {
                      text: "پرداخت کامل",
                      icon: <Image src="/logo/receive.png" alt="transfer" width={24} height={24} className="mx-auto" />,
                      iconPosition: "right",
                      onClick: () => setValue("amount", productPrice ?? 0),
                    },
                  ]}
                />
              </div>
              <div className="flex flex-col p-4 w-full justify-between gap-2 text-gray">
                <Label htmlFor="message">مبلغ توافق شده</Label>

                <div className="relative w-full">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2">ریال</span>
                  <Controller
                    name="amount"
                    defaultValue={paymentPrice}
                    control={control}
                    rules={{
                      required: "وارد کردن مبلغ الزامی است",
                      validate: validateAmount,
                    }}
                    render={({ field }) => (
                      <Input
                        {...field}
                        type="text"
                        className="bg-card text-gray p-6"
                        value={field.value ? formatRial(field.value) : ""}
                        onChange={(e) => handleRialInputChange(e, field.onChange)}
                      />
                    )}
                  />
                </div>
                {errors.amount ? (
                  <p className="text-danger text-sm mt-1">{errors.amount.message}</p>
                ) : (
                  <p className="text-muted-foreground text-sm mt-0">
                    حداقل 10,000 ریال - حداکثر {productPrice?.toLocaleString("en-US") ?? "-"} ریال
                  </p>
                )}
              </div>
              <div className="flex flex-col p-4 mb-10 w-full justify-between gap-2 text-gray">
                <Label htmlFor="message">توضیحات</Label>
                <Controller
                  name="message"
                  control={control}
                  render={({ field }) => <Textarea {...field} className="bg-card text-gray p-4" />}
                />
              </div>
            </div>
            <div className="sticky-footer">
              <ActionButton
                buttons={[
                  {
                    text: "اتمام ویرایش",
                    type: "submit",
                  },
                ]}
              />
            </div>
          </form>
        </main>
      )}
    </>
  );
};

export default PriceConfirmPage;
