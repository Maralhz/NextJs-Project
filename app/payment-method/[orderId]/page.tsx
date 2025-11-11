"use client";

import { PrdoctInformation, tokenData } from "@/.next/types/api";
import { IConfirmFormValues } from "@/.next/types/form";
import ActionButton from "@/components/Buttons/ActionButton";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useUserStore } from "@/stores/useStore";
import { Alert } from "@heroui/react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import LoadingPage from "./loading";

const PaymentMethod = () => {
  const router = useRouter();

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<IConfirmFormValues>({
    defaultValues: {
      paymentMethod: "",
      agree: false,
    },
  });

  const radioOptions = [
    {
      value: "direct",
      label: "پرداخت مستقیم",
      description:
        "در این حالت مبلغی که وارد کردید را پرداخت می‌کنید. پس از پرداخت، وجه به‌صورت امن نزد پیش‌پال امانت می‌ماند تا فروشنده معامله را تأیید و کالا را ارسال کند.",
    },
    {
      value: "confirm",
      label: "تایید برای پرداخت",
      description:
        "در این روش ابتدا مبلغ پیشنهادی خود را برای فروشنده ثبت می‌کنی. در صورت تأیید فروشنده، پرداخت برای همان مبلغ انجام می‌شود و معامله قطعی است. پس از تأیید، امکان لغو معامله به دلیل مبلغ وجود ندارد.",
    },
  ];

  const orderUser = useUserStore((state) => state.userData) as tokenData | null;
  const accessToken = orderUser?.data?.access_token;

  const { orderId } = useParams();

  const hasFetched = useRef(false);

  const {
    fetch,
    loading,
    error,
    data: dealInformation,
  } = useDataGetter<PrdoctInformation>({
    url: (orderId: any) => `orders/v1/divar/get-order-data/${orderId}`,
    token: accessToken,
  });

  const { fee, phoneNumber, totalPrice, productTitle, hasCustomer, basePrice } =
    dealInformation?.data ?? {};

  useEffect(() => {
    if (!hasFetched.current && orderId && accessToken) {
      hasFetched.current = true;
      fetch({ urlParams: orderId });
    }
  }, [orderId, accessToken]);

  const infoItems = [
    { label: "محصول موردنظر:", value: productTitle },
    { label: "شماره موبایل شما:", value: phoneNumber },
    { label: "مبلغ توافق شده:", value: basePrice },
    { label: "کارمزد پیش‌پال:", value: fee },
  ];

  const onSubmit = (values: IConfirmFormValues) => {
    console.log("Selected payment method:", values.paymentMethod);
    // router.push("/next-page"); // navigate on successful submit
  };
  return (
    <>
      {loading ? (
        <LoadingPage />
      ) : (
        <main className="payment-method main-container">
          <form
            className="flex flex-col flex-1"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="deal-information flex-1 px-6">
              <div className="information mt-6 flex gap-2 flex-col p-2 font-bold text-secondary-foreground">
                {infoItems.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex flex-row justify-between px-4 mb-4 whitespace-nowrap gap-20">
                      <p className="">{item.label}</p>
                      <p className="truncate max-w-[100px]">{item.value}</p>
                    </div>
                    <hr className="text-hr" />
                  </div>
                ))}
                <div className="flex flex-row justify-between pr-4 items-center">
                  <p className="w-3/4 text-start">کد تخفیف:</p>
                  <div className="flex flex-row gap-1">
                    <Input className="w-2/3" />
                    <Button>اعمال</Button>
                  </div>
                </div>
              </div>
              <div className="price flex mt-10 flex-col">
                <p className="font-bold text-lg">مبلغ قابل پرداخت:</p>
                <p className="font-extrabold text-4xl mt-4">{totalPrice}</p>
              </div>
              <div className="radio-btns flex flex-col px-2 overflow-hidden">
                <Controller
                  name="paymentMethod"
                  control={control}
                  rules={{ required: "لطفا یک گزینه را انتخاب کنید" }}
                  render={({ field }) => (
                    <>
                      {/* Validation error outside RadioGroup */}
                      {(errors.agree || errors.paymentMethod) && (
                        <div className="flex justify-center mt-2">
                          <Alert
                            color="danger"
                            title={
                              errors.paymentMethod
                                ? errors.paymentMethod.message
                                : errors.agree
                                ? errors.agree.message
                                : ""
                            }
                            className="shadow-lg rounded-xl px-4 py-3 text-sm w-full mx-auto text-center"
                          />
                        </div>
                      )}
                      {/* RadioGroup must contain only RadioGroupItems */}
                      <RadioGroup
                        dir="rtl"
                        className="flex flex-col gap-4 mt-10"
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        {radioOptions.map((option) => (
                          <Label
                            htmlFor={option.value}
                            key={option.value}
                            className="cursor-pointer"
                          >
                            <div
                              className={`flex flex-col p-4 border rounded-lg transition-colors
                ${
                  errors.paymentMethod
                    ? "border-danger bg-light-danger"
                    : field.value === option.value
                    ? "border-primary bg-blue-50"
                    : "border-light-gray hover:bg-very-light-gray"
                }`}
                            >
                              <div className="flex items-center gap-2">
                                <RadioGroupItem
                                  value={option.value}
                                  id={option.value}
                                />
                                <span className="text-medium font-semibold text-blue-title">
                                  {option.label}
                                </span>
                              </div>
                              <p className="text-sm mt-1 pr-6 text-right text-secondary-foreground">
                                {option.description}
                              </p>
                            </div>
                          </Label>
                        ))}
                      </RadioGroup>
                    </>
                  )}
                />
              </div>
            </div>
            <div className="checkbox flex items-center px-6 justify-center gap-6 mt-10">
              <Controller
                name="agree"
                control={control}
                rules={{ required: "لطفا  شرایط استفاده را بپذیرید!!" }}
                render={({ field }) => (
                  <div className="flex flex-row items-center gap-1">
                    <Checkbox
                      id="agree"
                      checked={field.value || false}
                      onCheckedChange={field.onChange}
                      className={`checkbox-message cursor-pointer ${
                        errors.agree ? "text-danger" : ""
                      }`}
                    />
                    <span
                      className={`checkbox-message cursor-pointer ${
                        errors.agree ? "text-danger" : ""
                      }`}
                      onClick={() => field.onChange(!field.value)}
                    >
                      شرایط استفاده از خدمات و حریم خصوصی پیش‌پال را می‌پذیرم.
                    </span>
                  </div>
                )}
              />
            </div>
            <div className="sticky-footer">
              <ActionButton
                buttons={[
                  {
                    text: "ویرایش",
                    isBackButton: true,
                    onClick: () => router.push("/price-confirm/"),
                  },
                  {
                    text: "تایید",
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

export default PaymentMethod;
