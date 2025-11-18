"use client";

import { Alert, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Image from "next/image";
import ActionButton from "../ActionButton/ActionButton";
import Notification from "../Notification/Notification";
import { getDivarUserData } from "@/app/actions/oauth/divar/getDivarUserData";
import { useUserStore } from "@/stores/useStore";

interface CustomModalProps {
  isOpen: boolean;
  onOpenChange: () => void;
  setShowError: React.Dispatch<React.SetStateAction<boolean>>;
  phoneNumber?: string;
  nationalCode?: string;
  userId?: any;
  orderId?: any;
}

const CustomModal = ({ isOpen, onOpenChange, setShowError, phoneNumber, nationalCode, orderId, userId }: CustomModalProps) => {
  const router = useRouter();
  const [error, setError] = useState<string>("");
  const setDivarUserUpdate = useUserStore((state) => state.setDivarUserData);
  const [phoneNum, setPhoneNum] = useState<string>("");
  const handleConfirm = async (onClose: () => void) => {
    if (!userId || !phoneNumber || !orderId) {
      setShowError(true);
      return;
    }

    const result = await getDivarUserData({
      userId,
      phoneNumber,
      orderId,
    });
    console.log("result", result);
    if (result.error) {
      setShowError(true);
      // setError(true);
      return;
    }
    setDivarUserUpdate(result.data);
    onClose();
    setPhoneNum(phoneNumber);
    router.push("/price-confirm");
  };

  // const validateNationalCode = (code: string): boolean => {
  //   if (code.length !== 10 || !/^\d+$/.test(code)) {
  //     setError("کدملی باید دقیقاً ۱۰ رقم باشد");
  //     return false;
  //   }
  //   setError("");
  //   return true;
  // };
console.log("num",phoneNum)
console.log("phoneNumber",phoneNumber)
  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} isDismissable={false} hideCloseButton={true}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <p className="flex justify-center mb-4">{phoneNumber ? "تایید شماره تلفن" : "تایید هویت"}</p>
              <hr></hr>
            </ModalHeader>
            <ModalBody>
              {phoneNumber ? (
                <>
                  <p className="flex font-semibold justify-center">شما با این شماره وارد شدید!!</p>
                  <div className="number-box relative flex items-center font-bold justify-center">
                    <>
                      <span className="font-bold text-secondary">{phoneNumber}</span>
                      <div className="absolute left-4">
                        <Image src="/logo/mobile.svg" alt="phone-number" width={25} height={25} className="mx-auto" />
                      </div>
                    </>
                  </div>
                  <p className="text-danger font-extrabold mb-4">توجه!!</p>

                  <p className="mb-8 font-bold">
                    واریز و برداشت وجه معامله، صرفاً از طریق حساب بانکی‌ای انجام می‌شود که به همین{" "}
                    <span className="text-danger">شماره تلفن</span> تعلق دارد.
                  </p>
                </>
              ) : (
                <>
                  <p className="flex font-semibold justify-center">برای تأیید شماره تلفن، لازم است کد ملی خود را وارد کنید.</p>
                  <div className="number-box relative flex items-center font-bold justify-center">
                    <span className="font-bold text-secondary">dsads</span>
                  </div>
                  <p className="text-danger font-extrabold mb-4">توجه!!</p>
                  <p className="mb-8 font-bold">
                    کدملی که وارد میکنید باید متعلق به این شماره باشد <span className="text-danger">{phoneNum}</span> تعلق دارد.
                  </p>
                </>
              )}
            </ModalBody>
            <ModalFooter className="flex justify-center">
              <ActionButton
                buttons={[
                  {
                    text: phoneNumber ? "متوجه شدم" : "تایید و استعلام",
                    onClick: () => handleConfirm(onClose),
                  },
                ]}
              />
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default CustomModal;
