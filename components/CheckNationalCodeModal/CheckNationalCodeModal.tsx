"use client";

import { IModalValues } from "@/.next/types/form";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useAuthStore } from "@/stores/useAuthStore";
import { addToast, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import ActionButton from "../ActionButton/ActionButton";
import Notification from "../Notification/Notification";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { MODAL_APIS } from "./meta/constants";

interface CheckNationalCodeProps {
  isOpen: boolean;
  onOpenChange: () => void;
  phoneNumber?: string;
  isCustomer?: boolean;
  isAgreed?: boolean;
  fetchCoding: (options: { data: any }) => Promise<any>;
  zarinpalFetch: (options: { data: any }) => Promise<any>;
  paymentId?: any;
}

const CheckNationalCodeModal = ({
  isOpen,
  onOpenChange,
  phoneNumber,
  isCustomer,
  isAgreed,
  fetchCoding,
  zarinpalFetch,
  paymentId,
}: CheckNationalCodeProps) => {
  // -----------ACCESS TOKEN ---------
  const { loadToken, accessToken } = useAuthStore();

  useEffect(() => {
    loadToken();
  }, [loadToken]);
  // -----------FETCH ---------
  const { fetch: verifyFetch, error: verfiyError } = useDataGetter({
    url: MODAL_APIS.verifyNationalCode,
    token: accessToken,
  });
  
  // -----------SUBMIT ---------
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<IModalValues>({
    defaultValues: {
      coding: "",
    },
  });

  const onSubmit = async ({ coding }: IModalValues) => {
    const { error } = await verifyFetch({
      data: { nationalCode: coding },
    });
    if (error) {
      return;
    }
    let body: any = {};

    if (isCustomer) {
      body = {
        teamAndConditionCustomer: isAgreed,
      };
    } else {
      body = {
        teamAndConditionSalesMan: isAgreed,
      };
    }
    const result = await fetchCoding({ data: body });
    if (result?.data?.data === true) {
      const zarinpalResult = await zarinpalFetch({
        data: { paymentId },
      });
      addToast({
        title: result?.data?.message,
        color: "success",
      });

      const paymentUrl = zarinpalResult?.data?.data?.paymentUrl;
      if (paymentUrl) {
        window.location.href = paymentUrl;
      }
      return;
    }
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} isDismissable={true} hideCloseButton={true}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <p className="flex justify-center mb-4 text-muted">تایید هویت</p>
              <hr className="text-hr"></hr>
            </ModalHeader>
            <ModalBody>
              <form className="flex flex-col gap-6  px-4" onSubmit={handleSubmit(onSubmit)}>
                <p className="flex font-semibold justify-center text-secondary">برای تأیید شماره تلفن، لازم است کد ملی خود را وارد کنید.</p>
                <div className="flex font-bold justify-center flex-col gap-2">
                  <Label className="text-gray px-1">کدملی</Label>
                  <Controller
                    name="coding"
                    control={control}
                    rules={{
                      required: "وارد کردن کد ملی الزامی است",
                    }}
                    render={({ field }) => (
                      <Input
                        {...field}
                        inputMode="numeric"
                        pattern="[0-9]*"
                        className="bg-card text-gray p-6"
                        value={field.value}
                        onChange={field.onChange}
                      />
                    )}
                  />
                  {errors.coding && <p className="text-danger text-sm mt-1">{errors.coding.message}</p>}
                </div>
                <div className="flex flex-col gap-2 mt-6">
                  <p className="text-danger font-extrabold">توجه!!</p>
                  <p className="font-bold text-card-info">
                    کدملی که وارد میکنید باید متعلق به این شماره باشد <span className="text-danger">{phoneNumber}</span> تعلق دارد.
                  </p>
                </div>
                {verfiyError && <Notification title={verfiyError} color="danger" />}
                <ActionButton
                  className="mb-4"
                  buttons={[
                    {
                      text: "تایید و استعلام",
                      type: "submit",
                    },
                  ]}
                />
              </form>
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default CheckNationalCodeModal;
