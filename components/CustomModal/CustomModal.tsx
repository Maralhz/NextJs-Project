"use client";

import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
import React from "react";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";

interface CustomModalProps {
  isOpen: boolean;
  onOpenChange: () => void;
  setShowError: React.Dispatch<React.SetStateAction<boolean>>;
  fetch: () => Promise<{ data: unknown; error: string | null }>;
  phoneNumber?: string;
}

const CustomModal = ({
  isOpen,
  onOpenChange,
  setShowError,
  fetch,
  phoneNumber,
}: CustomModalProps) => {
  const router = useRouter();
  return (
    <div>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} isDismissable={false}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <p className="flex"> شماره موبایل</p>
              </ModalHeader>
              <ModalBody>
                <>
                  <p className="font-semibold">با این شماره وارد شدید</p>
                  <div className="number-box font-bold" color="primary">
                    {phoneNumber}
                  </div>
                  <p className="mb-8">
                    واریز و برداشت وجه معامله٬ فقط از طریق حساب بانکی متعلق به
                    همین شماره امکان پذیر است
                  </p>
                </>
              </ModalBody>
              <ModalFooter className="flex justify-center my-4">
                <Button
                  color="primary"
                  className="w-full"
                  onClick={async () => {
                    const { error } = await fetch();
                    // if (!error) {
                    // onClose();
                    router.push("/price-confirm");
                    // } else {
                    // setShowError(true);
                    onClose();
                    // }
                  }}
                >
                  متوجه شدم
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
};

export default CustomModal;
