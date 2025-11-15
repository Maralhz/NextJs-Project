"use client";

import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
import Image from "next/image";
import ActionButton from "../ActionButton/ActionButton";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface ConfirmModalProps {
  isOpen: boolean;
  onOpenChange: () => void;
  isCustomer?: Boolean;
}

const ConfirmModal = ({
  isOpen,
  onOpenChange,
  isCustomer,
}: ConfirmModalProps) => {
  const router = useRouter();
  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      isDismissable={false}
      hideCloseButton={false}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <p className="flex justify-center mb-4">تایید معامله</p>
              <hr></hr>
            </ModalHeader>
            <ModalBody>
              <div className="flex flex-col gap-4 justify-between mt-4">
                <Image
                  src="/logo/Products.png"
                  alt="logo"
                  width={120}
                  height={120}
                  className="mx-auto"
                />
                {isCustomer ? (
                  <span className="font-bold">
                    با توجه به قیمت پیشنهاد شده معامله رو تایید میکنید؟
                  </span>
                ) : (
                  <p>با توجه به قیمت خریداری معامله رو تایید میکنید؟</p>
                )}
              </div>
            </ModalBody>
            <ModalFooter className="flex justify-center">
              {/* <Link href="/transaction-approved"> */}
              <ActionButton
                buttons={[
                  {
                    text: "تایید معامله",
                    onClick: () => {
                      onClose();
                     isCustomer ?  router.push("./transaction-approved") :  router.push("./transaction-started");
                    },
                  },
                ]}
              />
              {/* </Link> */}
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default ConfirmModal;
