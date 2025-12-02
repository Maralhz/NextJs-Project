"use client";

import { useDataGetter } from "@/hooks/useDataGetter";
import { useAuthStore } from "@/stores/useAuthStore";
import { useDivarAuthStore } from "@/stores/useDivarAuthStore";
import { addToast, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ActionButton from "../ActionButton/ActionButton";
import { MODAL_ENDPOINTS } from "./meta/constants";

interface ConfirmModalProps {
  isOpen: boolean;
  onOpenChange: () => void;
  isPurchased?: Boolean;
  params?: any;
  isRecieved?: boolean;
}

const ConfirmModal = ({ isOpen, onOpenChange, isPurchased, params, isRecieved = false }: ConfirmModalProps) => {
  const router = useRouter();
  // -----------ACCESS TOKEN ---------
  const { loadToken, accessToken } = useAuthStore();
  const { accessToken: divarAccessToken, loadToken: loadDivarToken } = useDivarAuthStore();

  useEffect(() => {
    loadToken();
    loadDivarToken();
  }, [loadToken, loadDivarToken]);
  // -----------FETCH---------
  const { fetch, error: errorMessage } = useDataGetter({
    url: !isPurchased ? MODAL_ENDPOINTS.approveOrder : MODAL_ENDPOINTS.approveDelivery,
    data: { paymentPublicId: params, token: divarAccessToken },
    token: accessToken,
  });

  const handleConfirm = async (onClose: () => void) => {
    const result = await fetch();
    if (result.error) {
      addToast({
        title: errorMessage,
        color: "danger",
      });
    }
    if (result.data) {
      onClose();
      router.push(!isPurchased ? `/transaction-approved/${params}` : `/transaction-started/${params}`);
    }
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} isDismissable={true} hideCloseButton={false}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <p className="flex justify-center mb-4">تایید معامله</p>
              <hr></hr>
            </ModalHeader>
            <ModalBody>
              <div className="flex flex-col gap-4 justify-between mt-4 font-bold">
                <Image src="/logo/Products.png" alt="logo" width={120} height={120} className="mx-auto" />
                {isRecieved ? (
                  <span>آیا سفارش به دست شما رسیده است؟</span>
                ) : isPurchased ? (
                  <p>با توجه به قیمت خریداری معامله رو تایید میکنید؟</p>
                ) : (
                  <span>با توجه به قیمت پیشنهاد شده معامله رو تایید میکنید؟</span>
                )}
                {isRecieved && (
                  <p className="text-danger">درصورت تایید‌ وضعیت سفارش به تحویل شده تغییر کرده و امکان شکایت و پیگیری وجود ندارد.</p>
                )}
              </div>
            </ModalBody>
            <ModalFooter className="flex justify-center">
              <ActionButton
                buttons={[
                  {
                    text: "تایید معامله",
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

export default ConfirmModal;
