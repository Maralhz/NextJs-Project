"use client";

import { IPostingMethodValues } from "@/.next/types/form";
import ActionButton from "@/components/ActionButton/ActionButton";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";

export default function PsotingMethod() {
  const {
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<IPostingMethodValues>({
    defaultValues: {
      // amount: 0,
      // message: "",
    },
  });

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
          <section>
            <div className="flex flex-col gap-2">
              <Label>روش ارسال</Label>
              <Select>
                <SelectTrigger className="w-full" dir="rtl">
                  <SelectValue placeholder="روش ارسال را انتخاب کنید" className="text-center" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="person">حضوری</SelectItem>
                    <SelectItem value="post">پست</SelectItem>
                    <SelectItem value="tibox">تیباکس</SelectItem>
                    <SelectItem value="chapar">چاپار</SelectItem>
                    <SelectItem value="others">غیره</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </section>
        </div>
        <section className="sticky-footer">
          <ActionButton
            buttons={[
              {
                text: "ثبت اطلاعات ارسال",
                //   onClick: () => router.push("/price-confirm/"),
              },
            ]}
          />
        </section>
      </form>
    </main>
  );
}
