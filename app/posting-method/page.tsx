"use client";

import { IPostingMethodValues } from "@/.next/types/form";
import ActionButton from "@/components/ActionButton/ActionButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { postingOptions } from "./meta/constants";

export default function PsotingMethod() {
  const {
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<IPostingMethodValues>({
    defaultValues: {
      postingMethod: undefined,
      trackingCode: "",
      message: "",
      otherMethod: "",
    },
  });

  const selectedMethod = watch("postingMethod");

  const inPersonSelected = selectedMethod === "person";

  const isOthersSelected = selectedMethod === "others";

  useEffect(() => {
    if (inPersonSelected) {
      setValue("trackingCode", ""); // reset value
    }
  }, [inPersonSelected, setValue]);

  const onSubmit = async ({}: // amount: paymentAmount,
  // message: description,
  IPostingMethodValues) => {};

  return (
    <main className="postign-method main-container">
      <form className="flex flex-col flex-1" onSubmit={handleSubmit(onSubmit)}>
        {/* {showError && <Notification title={updateError || getError} fixed />} */}
        <div className="flex-1 px-6">
          <section className="header my-10 px-8 flex flex-col gap-10">
            <h1 className="font-extrabold text-2xl">تایید و ارسال مرسوله</h1>
            <h2 className="font-semibold text-lg">لطفا اطلاعات پستی مرسوله را وارد کنید</h2>
          </section>
          <section className="inputs flex flex-col gap-10">
            {/* selection */}
            <div className="flex flex-col gap-2">
              <Label className="text-gray">روش ارسال</Label>
              <Controller
                name="postingMethod"
                control={control}
                rules={{ required: "روش ارسال اجباری است" }}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger className="w-full py-6 border-hr bg-card" dir="rtl">
                      <SelectValue placeholder="روش ارسال را انتخاب کنید" className="text-center" />
                    </SelectTrigger>
                    <SelectContent className="border-none bg-white shadow-md">
                      <SelectGroup dir="rtl">
                        {postingOptions.map((option) => (
                          <SelectItem
                            key={option.value}
                            value={option.value}
                            className="cursor-pointer data-highlighted:bg-very-light-gray py-3"
                          >
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.postingMethod && <p className="text-red-500 text-sm">{errors.postingMethod.message}</p>}
            </div>
            {/* others input */}
            {isOthersSelected && (
              <div className="flex flex-col gap-2">
                <Label className="text-gray">روش ارسال مورد نظر</Label>
                <Controller
                  name="otherMethod"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      placeholder="مثلاً پیک موتوری، پست سفارشی و ..."
                      className="py-6 border-hr bg-card"
                    />
                  )}
                />
              </div>
            )}
            {/* sec input */}
            <div className={`flex flex-col gap-2 ${inPersonSelected ? "cursor-not-allowed" : "cursor-text"}`}>
              <Label className="text-gray">کد مرسوله</Label>
              <Controller
                name="trackingCode"
                control={control}
                rules={{ required: !inPersonSelected ? "کد مرسوله اجباری است" : undefined }}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder={inPersonSelected ? "کد مرسوله شامل روش حضوری نمیشود." : "کد مرسوله را وارد کنید..."}
                    className={`py-6 border-hr placeholder:text-sm ${inPersonSelected ? "placeholder:text-muted bg-gray-300" : "bg-card"}`}
                    dir="rtl"
                    type="number"
                    disabled={inPersonSelected}
                  />
                )}
              />
              {errors.trackingCode && <p className="text-red-500 text-sm">{errors.trackingCode.message}</p>}
            </div>
            {/* textarea */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="message" className="text-gray">
                توضیحات
              </Label>
              <Controller
                name="message"
                control={control}
                render={({ field }) => (
                  <Textarea
                    {...field}
                    className="bg-card border-hr placeholder:text-sm"
                    placeholder="توضیحات مربوط به ارسال مرسوله را وارد کنید..."
                  />
                )}
              />
            </div>
          </section>
        </div>
        <section className="sticky-footer">
          <ActionButton
            buttons={[
              {
                text: "ثبت اطلاعات ارسال",
                type: "submit",
                //   onClick: () => router.push("/price-confirm/"),
              },
            ]}
          />
        </section>
      </form>
    </main>
  );
}
