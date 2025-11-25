"use client";

import { getDivarUserData } from "@/app/actions/oauth/divar/getDivarUserData";
import { useUserStore } from "@/stores/useStore";
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ActionButton from "../ActionButton/ActionButton";
import Notification from "../Notification/Notification";

interface CheckPhoneModalProps {
  isOpen: boolean;
  onOpenChange: () => void;
  phoneNumber?: string;
  userId?: any;
  orderId?: any;
}

const CheckPhoneModal = ({ isOpen, onOpenChange, phoneNumber, orderId, userId }: CheckPhoneModalProps) => {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);

  const setDivarUserUpdate = useUserStore((state) => state.setDivarUserData);

  const handleConfirm = async (onClose: () => void) => {
    if (!userId || !phoneNumber || !orderId) {
      setError("خطای نامشخصی رخ داده است");
      return;
    }

    const result = await getDivarUserData({
      userId,
      phoneNumber,
      orderId,
    });

    if (result.error) {
      setError(result.error);
      return;
    }
    setDivarUserUpdate(result.data);
    onClose();
    router.push("/price-confirm");
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} isDismissable={false} hideCloseButton={true}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <p className="flex justify-center mb-4 text-muted">تایید شماره تلفن</p>
              <hr className="text-hr"></hr>
            </ModalHeader>
            <ModalBody>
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
                {error && <Notification title={error} color="danger" />}
              </>
            </ModalBody>
            <ModalFooter className="flex justify-center">
              <ActionButton
                buttons={[
                  {
                    text: "متوجه شدم",
                    onClick: () => {
                      handleConfirm(onClose);
                    },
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

export default CheckPhoneModal;
