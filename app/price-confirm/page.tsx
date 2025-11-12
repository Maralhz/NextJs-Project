"use client";

import { IOauthUserData, IProductData, ITokenData } from "@/.next/types/api";
import { IFormInput } from "@/.next/types/form";
import ActionButton from "@/components/ActionButton/ActionButton";
import Notification from "@/components/Notification/Notification";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useDataGetter } from "@/hooks/useDataGetter";
import { usePriceValidation } from "@/hooks/usePriceValidation";
import { useRialInput } from "@/hooks/useRialInput";
import { useUserStore } from "@/stores/useStore";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { API_ENDPOINTS } from "./meta/constants";

const PriceConfirmPage = () => {
  const oauthUser = useUserStore(
    (state) => state.createUserData as IOauthUserData | null
  );
  const orderUser = useUserStore(
    (state) => state.userData
  ) as ITokenData | null;

  const productId = oauthUser?.data?.user?.productId ?? ""; // in local sotarge saved with omitting when reload

  const accessToken = orderUser?.data?.access_token; //in local sorage save wihtout omitting

  const orderId = orderUser?.data?.orderId;

  const router = useRouter();

  const { fetch, data: productData } = useDataGetter<IProductData>({
    url: API_ENDPOINTS.getProductData,
    token: accessToken,
  });
  const [showError, setShowError] = useState(false);

  const { fetch: getFetch, data: getData } = useDataGetter({
    url: API_ENDPOINTS.get,
    token: accessToken,
  });

  // useEffect(() => {
  //   if (productId && accessToken) {
  //     fetch({ urlParams: productId });
  //   }
  // }, [productId, accessToken]);
  // console.log("get",getData)

  const {
    fetch: createOrUpdateFetch,
    error: createOrUpdateError,
    data: createOrUpdateData,
  } = useDataGetter({
    url: getData ? API_ENDPOINTS.update : API_ENDPOINTS.create,
    token: accessToken,
  });

  useEffect(() => {
    if (productId && accessToken) {
      fetch({ urlParams: productId });
    }
  }, [productId, accessToken]);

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

  const onSubmit = async ({
    amount: paymentAmount,
    message: description,
  }: IFormInput) => {
    const { error, data } = await createOrUpdateFetch({
      data: getData
        ? { id: orderId, paymentAmount }
        : { paymentAmount, description, orderId },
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

  return (
    <main className="price-confirm main-container">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1">
        {showError && <Notification title={createOrUpdateError} fixed />}
        <div className="flex-1 px-6">
          <h1 className="flex flex-row p-4 w-full justify-around items-center text-md font-bold text-secondary mt-4 border-y border-muted-foreground">
            {productTitle}
          </h1>
          <div className="flex flex-col text-center justify-between p-4 text-md gap-4 font-bold">
            <p className="text-gray">مبلغ ذکر شده در آگهی:</p>
            <p className="text-secondary-foreground text-2xl">
              {productPrice
                ? `${productPrice.toLocaleString("en-US")} ریال`
                : "-"}
            </p>
          </div>
          <div className="px-6 mb-5">
            <ActionButton
              smallSize
              buttons={[
                {
                  text: "پرداخت کامل",
                  icon: (
                    <Image
                      src="/logo/receive.png"
                      alt="transfer"
                      width={24}
                      height={24}
                      className="mx-auto"
                    />
                  ),
                  iconPosition: "right",
                  onClick: () => setValue("amount", productPrice ?? 0),
                },
              ]}
            />
          </div>
          <div className="flex flex-col p-4 w-full justify-between gap-2 text-gray">
            <Label htmlFor="message">مبلغ توافق شده</Label>

            <div className="relative w-full">
              <span className="absolute left-4 top-1/2 -translate-y-1/2">
                ریال
              </span>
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
              <p className="text-danger text-sm mt-1">
                {errors.amount.message}
              </p>
            ) : (
              <p className="text-muted-foreground text-sm mt-0">
                حداقل 10,000 ریال - حداکثر{" "}
                {productPrice?.toLocaleString("en-US") ?? "-"} ریال
              </p>
            )}
          </div>
          <div className="flex flex-col p-4 mb-10 w-full justify-between gap-2 text-gray">
            <Label htmlFor="message">توضیحات</Label>
            <Controller
              name="message"
              control={control}
              render={({ field }) => (
                <Textarea {...field} className="bg-card text-gray p-4" />
              )}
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
  );
};

export default PriceConfirmPage;
