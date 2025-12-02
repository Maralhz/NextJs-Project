"use client";

import { IProductData, ITokenData } from "@/.next/types/api";
import { IFormInput } from "@/.next/types/form";
import ActionButton from "@/components/ActionButton/ActionButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useDataGetter } from "@/hooks/useDataGetter";
import { usePriceValidation } from "@/hooks/usePriceValidation";
import { useRialInput } from "@/hooks/useRialInput";
import { useAuthStore } from "@/stores/useAuthStore";
import { useUserStore } from "@/stores/useStore";
import { addToast } from "@heroui/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import LoadingPage from "./loading";
import { API_ENDPOINTS } from "./meta/constants";

const PriceConfirmPage = () => {
  const router = useRouter();
  const orderUser = useUserStore((state) => state.divarUserData) as ITokenData | null;

  const { productId, paymentPublicId, orderId, isNeedApproveSupply, waitingPaid, waitingDelivered, waitSupplyForDelivery } =
    orderUser?.data || {};

  const [showError, setShowError] = useState(false);

  // -----------ACCESS TOKEN ---------
  const { loading, loadToken, accessToken } = useAuthStore();

  useEffect(() => {
    loadToken();
  }, [loadToken]);

  const {
    fetch: fetchProdcutData,
    data: productData,
    loading: getLoading,
  } = useDataGetter<IProductData>({
    url: API_ENDPOINTS.getProductData,
    token: accessToken,
  });

  useEffect(() => {
    if (!loading) {
      fetchProdcutData({ urlParams: productId });
    }
  }, [loading]);

  const { fetch: createFetch, error: createError } = useDataGetter({
    url: API_ENDPOINTS.create,
    token: accessToken,
  });

  if (paymentPublicId) {
    const path = waitSupplyForDelivery
      ? `posting-method/${paymentPublicId}`
      : waitingDelivered
      ? `transaction-approved/${paymentPublicId}`
      : isNeedApproveSupply
      ? `transaction-confirmation/${paymentPublicId}`
      : waitingPaid
      ? `transaction-approved/${paymentPublicId}`
      : `payment-method/${paymentPublicId}`;

    router.push(path);
    return null;
  }

  const { title: productTitle, price: productPrice } = productData?.data ?? {};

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
  // -----------SUBMIT ---------
  const onSubmit = async ({ amount: paymentAmount, message: description }: IFormInput) => {
    const { error, data } = await createFetch({
      data: { paymentAmount, description, orderId, productTitle, productBasePrice: productPrice },
    });

    if (error) {
      setShowError(true);
      return;
    }
    const publicId = data?.data?.paymentPublicId;
    router.push(`/payment-method/${publicId}`);
  };

  const validateAmount = usePriceValidation(productPrice ?? 0);

  const { handleRialInputChange, formatRial } = useRialInput();

  useEffect(() => {
    if (showError) {
      addToast({
        title: createError,
        color: "danger",
      });
    }
  }, [showError]);

  return (
    <>
      {loading || getLoading ? (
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
                    text: "تایید و ادامه",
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
