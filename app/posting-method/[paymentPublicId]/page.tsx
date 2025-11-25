"use client";

import { IPostingMethodValues } from "@/.next/types/form";
import ActionButton from "@/components/ActionButton/ActionButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { POST_METHOD_ENDPOINTS, postingOptions } from "./meta/constants";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useParams } from "next/navigation";
import { useAuthStore } from "@/stores/useAuthStore";
import { addToast } from "@heroui/react";
import { useUserStore } from "@/stores/useStore";
import { IOauthUserData } from "@/.next/types/api";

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
  const { loadToken, accessToken } = useAuthStore();

  useEffect(() => {
    loadToken();
  }, [loadToken]);

  const { paymentPublicId } = useParams();

  const selectedMethod = watch("postingMethod");

  const inPersonSelected = selectedMethod === "person";

  const isOthersSelected = selectedMethod === "others";

  const createUser = useUserStore((state) => state.createUserData) as IOauthUserData | null;

  const divarAcessToken = createUser?.data?.access_token;

  const handleBackToMainSite = () => {
    const externalUrl = new URL("https://open-platform-redirect.divar.ir/completion");
    window.location.href = externalUrl.toString();
  };

  useEffect(() => {
    if (inPersonSelected) {
      setValue("trackingCode", "");
    }
  }, [inPersonSelected, setValue]);

  const { fetch: createFetch } = useDataGetter({
    url: POST_METHOD_ENDPOINTS.create,
    token: accessToken,
  });

  const onSubmit = async (values: IPostingMethodValues) => {
    const { error } = await createFetch({
      data: {
        deliveryCode: inPersonSelected ? undefined : values.trackingCode,
        deliveryNote: isOthersSelected ? values.otherMethod : undefined,
        description: values?.message,
        deliveryWay: values?.postingMethod,
        paymentPublicId,
        DivarToken: divarAcessToken,
      },
    });
    if (error) {
      addToast({
        title: error,
        color: "danger",
      });
      return;
    }
    handleBackToMainSite();
  };

  return (
    <main className="postign-method main-container">
      <form className="flex flex-col flex-1" onSubmit={handleSubmit(onSubmit)}>
        <div className="flex-1 px-6">
          <section className="header my-10 px-8 flex flex-col gap-10">
            <h1 className="font-extrabold text-2xl text-panel-btn">تایید و ارسال مرسوله</h1>
            <h2 className="font-semibold text-lg">لطفا اطلاعات پستی مرسوله را وارد کنید</h2>
          </section>
          <section className="inputs flex flex-col gap-10">
            {/* selection */}
            <div className="flex flex-col gap-2">
              <Label className="text-cyan">روش ارسال</Label>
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
                <Label className="text-cyan">روش ارسال مورد نظر</Label>
                <Controller
                  name="otherMethod"
                  control={control}
                  render={({ field }) => (
                    <Input {...field} placeholder="مثلاً پیک موتوری، پست سفارشی و ..." className="py-6 border-hr bg-card" />
                  )}
                />
              </div>
            )}
            {/* sec input */}
            <div className={`flex flex-col gap-2 ${inPersonSelected ? "cursor-not-allowed" : "cursor-text"}`}>
              <Label className="text-cyan">کد مرسوله</Label>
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
              <Label htmlFor="message" className="text-cyan">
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
                colorType: "panel",
                //   onClick: () => router.push("/price-confirm/"),
              },
            ]}
          />
        </section>
      </form>
    </main>
  );
}
