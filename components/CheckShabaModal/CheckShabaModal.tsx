"use client";

import { addToast, Modal, ModalBody, ModalContent, ModalHeader } from "@heroui/react";
import { Controller, useForm } from "react-hook-form";
import ActionButton from "../ActionButton/ActionButton";
import { SelectField } from "../SelectField/SelectField";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { persianDays, persianMonths, persianYears } from "./meta/constants";
import { useAuthStore } from "@/stores/useAuthStore";
import { useEffect } from "react";
import { useDataGetter } from "@/hooks/useDataGetter";
import { WALLET_ENDPOINTS } from "@/app/(userDashboard)/user-dashboard/wallet/meta/constants";

interface CheckShabaModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const CheckShabaModal = ({ isOpen, onOpenChange }: CheckShabaModalProps) => {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      coding: "",
      day: "",
      month: "",
      year: "",
    },
  });

  const { loading, loadToken, accessToken } = useAuthStore();

  useEffect(() => {
    loadToken();
  }, [loadToken]);

  const { fetch: getFetch, error: getError } = useDataGetter({
    url: WALLET_ENDPOINTS.get,
    token: accessToken,
  });

  useEffect(() => {
    if (!loading && isOpen) {
      const fetchData = async () => {
        const { error } = await getFetch();
        if (error) {
          addToast({
            title: error,
            color: "danger",
          });
        }
      };
      fetchData();
    }
  }, [loading,isOpen]);

  const onSubmit = async ({}) => {};

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} isDismissable={false} hideCloseButton={false}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <p className="flex justify-center mb-4">اطلاعات حساب جهت تسویه</p>
              <hr></hr>
            </ModalHeader>
            <ModalBody>
              <div className="flex flex-col gap-4 justify-between mt-4">
                <p className="px-8 text-lg mb-4">
                  شماره شبا وارد شده و شماره موبایل <span className="text-light-blue-phone">09991955168</span> باید متعلق به یک نفر باشد.
                </p>
                <form className="flex flex-col gap-6  px-4" onSubmit={handleSubmit(onSubmit)}>
                  <div className="flex font-bold justify-center flex-col gap-2">
                    <Label className="text-secondary-foreground px-1 font-bold">شماره شبا</Label>
                    <Controller
                      name="coding"
                      control={control}
                      rules={{
                        required: "وارد کردن شماره شبا الزامی است",
                      }}
                      render={({ field }) => (
                        <Input
                          {...field}
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          className="bg-card placeholder:text-gray p-6 border-hr placeholder:font-light "
                          value={field.value}
                          onChange={field.onChange}
                          placeholder="98-015-0-000000012345678901"
                        />
                      )}
                    />
                    {errors.coding && <p className="text-danger text-sm mt-1">{errors.coding.message}</p>}
                  </div>
                  <div className="flex flex-row gap-2 mb-10">
                    <SelectField name="day" control={control} label="روز" options={persianDays} defaultValue="1" />
                    <SelectField name="month" control={control} label="ماه" options={persianMonths} defaultValue="farvardin" />
                    <SelectField name="year" control={control} label="سال" options={persianYears} defaultValue="1400" />
                  </div>
                  <ActionButton
                    className="mb-4"
                    buttons={[
                      {
                        text: "تایید شماره شبا",
                        type: "submit",
                      },
                    ]}
                  />
                  {/* {errors.year && errors.month && errors.day && <Notification title={errors.year.message} color="danger" />} */}
                </form>
              </div>
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default CheckShabaModal;
