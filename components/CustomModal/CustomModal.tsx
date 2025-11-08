"use client";

import { useDataGetter } from "@/hooks/useDataGetter";
import {
  Alert,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
import { useRouter } from "next/navigation";
import React from "react";
import ActionButton from "../Buttons/ActionButton";
import Link from "next/link";
import { text } from "stream/consumers";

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
                <p className="flex"> شماره موبایل</p>
              </ModalHeader>
              <ModalBody>
                <>
                  {!userError ? (
                    <>
                      <p className="font-semibold">با این شماره وارد شدید</p>
                      <div className="number-box font-bold" color="primary">
                        {phoneNumber}
                      </div>
                      <p className="mb-8">
                        واریز و برداشت وجه معامله٬ فقط از طریق حساب بانکی متعلق
                        به همین شماره امکان پذیر است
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
              <ModalFooter className="flex justify-center my-4">
                {/* {!userError ? ( */}
                  {/* <ActionButton
                    goNextText="متوجه شدم"
                    onClick={async () => {
                      // const { error } = await fetch();
                      // if (error) {
                      //   setShowError(true);
                      //   return;
                      // }
                      // onClose();
                      router.push("/price-confirm");
                    }}
                    buttons={[
                      text : "متوجه شدم",
                      onClick
                    ]}
                  /> */}
                {/* ) : (
                  <Link href="/create-order/2432629455035">
                    <ActionButton goNextText="برگشت به دیوار" hasMoreButtons={false}/>
                  </Link>
                )} */}
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
};

export default CustomModal;
