"use client";

import { ILoginPage } from "@/.next/types/form";
import ActionButton from "@/components/ActionButton/ActionButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { Controller, useForm } from "react-hook-form";

export default function LoginPage() {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ILoginPage>({
    defaultValues: {
      coding: "",
      phoneNumber: "",
    },
  });

  const onSubmit = async () => {};

  return (
    <>
      <form className="flex flex-col flex-1 justify-between" onSubmit={handleSubmit(onSubmit)}>
        <section className="number-checking flex flex-col mt-5 flex-1">
          <div className="px-2">
            <Image src="/logo/logo_B.png" alt="logo" width={254} height={254} className="mx-auto" />
            <div className="relative flex flex-col gap-2">
              <div className="relative">
                {/* Phone Icon */}
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                  <Image src="/logo/mobile.svg" alt="phone-number" width={25} height={25} />
                </div>

                {/* Input */}
                <Controller
                  name="phoneNumber"
                  control={control}
                  rules={{
                    required: "وارد کردن شماره تلفن الزامی است",
                    pattern: {
                      value: /^0\d{10}$/, // starts with 0 and 10 more digits
                      message: "شماره تلفن اشتباه وارد شده است",
                    },
                  }}
                  render={({ field }) => (
                    <Input
                      {...field}
                      inputMode="numeric"
                      type="tel"
                      className="bg-white text-gray p-6 pl-12"
                      value={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
              </div>
              {errors.phoneNumber && <p className="text-danger font-bold text-sm mt-1">{errors.phoneNumber.message}</p>}
            </div>
          </div>
          <div className="code-checking my-10">
            <p className="text-lg font-semibold">کد تأیید ارسال شد. لطفاً کد را وارد کنید.</p>
            <Controller
              name="coding"
              control={control}
              rules={{
                required: "وارد کردن شماره تلفن الزامی است",
                pattern: {
                  value: /^0\d{10}$/, // starts with 0 and 10 more digits
                  message: "شماره تلفن اشتباه وارد شده است",
                },
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  inputMode="numeric"
                  type="tel"
                  className="bg-white text-gray p-2 w-1/4 mt-4 text-center"
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          </div>
        </section>

        <section className="terms mb-20 px-2">
          <p className="text-gray font-bold mb-2">
            ایجاد حساب به این معنی است که شرایط و ظوابط خدمات، قوانین و سیاست های سایت مارا مطالعه کردید.
          </p>
          <span className="text-lg underline cursor-pointer">مطالعه شرایط و حریم خصوصی</span>
        </section>
        <section className="footer">
          <ActionButton
            className="my-10"
            buttons={[
              {
                text: "ورود",
                type: "submit",
                //   onClick: () => handleBackToMainSite(),
              },
            ]}
          />
        </section>
      </form>
    </>
  );
}
