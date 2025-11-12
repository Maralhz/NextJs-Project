"use client";

import {
  Alert,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import Image from "next/image";
import ActionButton from "../ActionButton/ActionButton";
import Notification from "../Notification/Notification";

interface CustomModalProps {
  isOpen: boolean;
  onOpenChange: () => void;
  setShowError: React.Dispatch<React.SetStateAction<boolean>>;
  phoneNumber?: string;
  fetch: () => Promise<{ data: any; error: string | null }>;
  userError?: string | null;
  title?: string;
  topMessage?: string;
  nationalCode?: string;
}

const CustomModal = ({
  isOpen,
  onOpenChange,
  setShowError,
  phoneNumber,
  fetch,
  userError,
  title,
  topMessage,
  nationalCode,
}: CustomModalProps) => {
  const router = useRouter();

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      isDismissable={false}
      hideCloseButton={true}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <p className="flex justify-center mb-4">{title}</p>
              <hr></hr>
            </ModalHeader>
            <ModalBody>
              {!userError ? (
                <>
                  <p className="flex font-semibold justify-center">
                    {topMessage}
                  </p>
                  <div className="number-box relative flex items-center font-bold justify-center">
                    {phoneNumber ? (
                      <>
                        <span className="font-bold text-secondary">
                          {phoneNumber}
                        </span>
                        <div className="absolute left-4">
                          <Image
                            src="/logo/mobile.svg"
                            alt="phone-number"
                            width={25}
                            height={25}
                            className="mx-auto"
                          />
                        </div>
                      </>
                    ) : (
                      <span className="font-bold text-secondary">
                        {nationalCode}
                      </span>
                    )}
                  </div>
                  <p className="text-danger font-extrabold mb-4">توجه!!</p>
                  {phoneNumber ? (
                    <p className="mb-8 font-bold">
                      واریز و برداشت وجه معامله، صرفاً از طریق حساب بانکی‌ای
                      انجام می‌شود که به همین{" "}
                      <span className="text-danger">شماره تلفن</span> تعلق دارد.
                    </p>
                  ) : (
                    <p className="mb-8 font-bold">
                      کدملی که وارد میکنید باید متعلق به این شماره باشد{" "}
                      <span className="text-danger">{phoneNumber}</span> تعلق
                      دارد.
                    </p>
                  )}
                </>
              ) : (
                <Notification title={userError} />
              )}
            </ModalBody>
            <ModalFooter className="flex justify-center">
              {!userError ? (
                <ActionButton
                  buttons={[
                    {
                      text: phoneNumber ? "متوجه شدم" : "تایید و استعلام",
                      onClick: async () => {
                        const { error } = await fetch();
                        if (error && phoneNumber) {
                          setShowError(true);
                          return;
                        }
                        onClose();
                        {
                          phoneNumber
                            ? router.push("/price-confirm")
                            : router.push("/transaction-confirmation");
                        }
                      },
                    },
                  ]}
                />
              ) : (
                <Link
                  href="/create-order/2432629455035"
                  className="block w-full"
                >
                  <ActionButton
                    buttons={[
                      {
                        text: "برگشت به دیوار",
                        isBackButton: true,
                      },
                    ]}
                  />
                </Link>
              )}
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default CustomModal;
