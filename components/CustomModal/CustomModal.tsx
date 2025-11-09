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
import ActionButton from "../Buttons/ActionButton";
import Image from "next/image";

interface CustomModalProps {
  isOpen: boolean;
  onOpenChange: () => void;
  setShowError: React.Dispatch<React.SetStateAction<boolean>>;
  phoneNumber?: string;
  fetch: () => Promise<{ data: unknown; error: string | null }>;
  userError?: string | null;
}

const CustomModal = ({
  isOpen,
  onOpenChange,
  setShowError,
  phoneNumber,
  fetch,
  userError,
}: CustomModalProps) => {
  const router = useRouter();

  return (
    <div>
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
                <p className="flex justify-center mb-4">تایید شماره تلفن</p>
                <hr></hr>
              </ModalHeader>
              <ModalBody>
                <>
                  {!userError ? (
                    <>
                      <p className="flex font-semibold justify-start">
                        با این شماره وارد شدید!!
                      </p>
                      <div className="number-box relative flex items-center font-bold justify-center">
                        <span className="font-bold text-secondary">
                          {phoneNumber}
                        </span>
                        <div className="absolute left-4">
                          <Image
                            src="/logo/mobile.svg"
                            alt="logo"
                            width={25}
                            height={25}
                            className="mx-auto"
                          />
                        </div>
                      </div>
                      <p className="text-danger font-extrabold mb-4">توجه!!</p>
                      <p className="mb-8 font-bold">
                        واریز و برداشت وجه معامله، صرفاً از طریق حساب بانکی‌ای
                        انجام می‌شود که به همین{" "}
                        <span className="text-danger">شماره تلفن</span> تعلق
                        دارد.
                      </p>
                    </>
                  ) : (
                    <div className="flex justify-center">
                      <Alert
                        color="danger"
                        title={userError}
                        className="shadow-lg rounded-xl px-4 py-3 text-sm w-full mx-auto text-center"
                      />
                    </div>
                  )}
                </>
              </ModalBody>
              <ModalFooter className="flex justify-center">
                {!userError ? (
                  <ActionButton
                    buttons={[
                      {
                        text: "متوجه شدم",
                        onClick: async () => {
                          const { error } = await fetch();
                          if (error) {
                            setShowError(true);
                            return;
                          }
                          onClose();
                          router.push("/price-confirm");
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
    </div>
  );
};

export default CustomModal;
