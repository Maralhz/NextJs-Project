"use client";

import { addToast, Modal, ModalBody, ModalContent, ModalHeader } from "@heroui/react";
import { Controller, useForm } from "react-hook-form";
import ActionButton from "../ActionButton/ActionButton";
import { SelectField } from "../SelectField/SelectField";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { persianDays, persianMonths, persianYears } from "./meta/constants";
import { useAuthStore } from "@/stores/useAuthStore";
import { useEffect, useRef } from "react";
import { useDataGetter } from "@/hooks/useDataGetter";
import { WALLET_ENDPOINTS } from "@/app/(userDashboard)/user-dashboard/wallet/meta/constants";
import { IIbanValues } from "@/.next/types/form";
import Notification from "../Notification/Notification";

interface CheckIbanModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const CheckIbanModal = ({ isOpen, onOpenChange }: CheckIbanModalProps) => {
  const onCloseRef = useRef<(() => void) | null>(null);

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<IIbanValues>({
    defaultValues: {
      coding: "",
      day: "",
      month: "",
      year: "",
    },
  });
  // -----------ACCESS TOKEN ---------
  const { loading, loadToken, accessToken } = useAuthStore();

  useEffect(() => {
    loadToken();
  }, [loadToken]);
  // -----------FETCH ---------
  const { fetch: getFetch, data: getData } = useDataGetter({
    url: WALLET_ENDPOINTS.get,
    token: accessToken,
  });

  const { fetch: verifyFetch, error: verifyError } = useDataGetter({
    url: WALLET_ENDPOINTS.verify,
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
  }, [loading, isOpen]);

  const phoneNumber = getData?.data?.phoneNumber;
  // -----------ON SUBMIT ---------
  const onSubmit = async (values: IIbanValues) => {
    const birthDate = `${values.year}${values.month}${values.day}`;

    const { error, data } = await verifyFetch({
      data: {
        iban: values.coding,
        birthDate,
      },
    });
    if (!error) {
      addToast({
        title: data?.message,
        color: "success",
      });
      onCloseRef.current?.();
    }
    return;
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} isDismissable={false} hideCloseButton={false}>
      <ModalContent>
        {(onClose) => {
          onCloseRef.current = onClose;
          return (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <p className="flex justify-center mb-4">اطلاعات حساب جهت تسویه</p>
                <hr></hr>
              </ModalHeader>
              <ModalBody>
                <div className="flex flex-col gap-4 justify-between mt-4">
                  <p className="px-8 text-lg mb-4">
                    شماره شبا وارد شده و شماره موبایل <span className="text-light-blue-phone">{phoneNumber ? phoneNumber : "---"}</span>{" "}
                    باید متعلق به یک نفر باشد.
                  </p>
                  {verifyError && <Notification title={verifyError} color="danger" className="mb-4" />}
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
                            className={`bg-card placeholder:text-gray p-6 border-hr placeholder:font-light ${
                              verifyError ? "border-danger" : ""
                            }`}
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="98-015-0-000000012345678901"
                          />
                        )}
                      />
                      {errors.coding && <p className="text-danger text-sm mt-1">{errors.coding.message}</p>}
                    </div>
                    <div className="flex flex-row gap-2 mb-10">
                      <SelectField
                        name="day"
                        control={control}
                        label="روز"
                        options={persianDays}
                        defaultValue="01"
                        className={`${verifyError ? "border-danger" : ""}`}
                      />
                      <SelectField
                        name="month"
                        control={control}
                        label="ماه"
                        options={persianMonths}
                        defaultValue="01"
                        className={`${verifyError ? "border-danger" : ""}`}
                      />
                      <SelectField
                        name="year"
                        control={control}
                        label="سال"
                        options={persianYears}
                        defaultValue="1400"
                        className={`${verifyError ? "border-danger" : ""}`}
                      />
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
                  </form>
                </div>
              </ModalBody>
            </>
          );
        }}
      </ModalContent>
    </Modal>
  );
};

export default CheckIbanModal;
