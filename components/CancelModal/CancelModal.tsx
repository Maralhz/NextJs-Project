"use client";

import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/modal";
import ActionButton from "../ActionButton/ActionButton";
import Image from "next/image";
import { useEffect } from "react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useUserStore } from "@/stores/useStore";
import { IOauthUserData } from "@/.next/types/api";
import { useDataGetter } from "@/hooks/useDataGetter";
import { addToast } from "@heroui/react";
import { CANCEL_MODAL_ENDPOINTS } from "./meta/constants";

interface CancelModalProps {
  isOpen: boolean;
  onOpenChange: () => void;
  params?: any;
}

const CancelModal = ({ isOpen, onOpenChange, params }: CancelModalProps) => {
  const { loadToken, accessToken } = useAuthStore();

  useEffect(() => {
    loadToken();
  }, [loadToken]);

  const createUser = useUserStore((state) => state.createUserData) as IOauthUserData | null;

  const divarAcessToken = createUser?.data?.access_token;

  const { fetch, error: errorMessage } = useDataGetter({
    url: CANCEL_MODAL_ENDPOINTS.cancelOrder,
    data: { token: divarAcessToken, paymentPublicId: params },
    token: accessToken,
  });

  const handleBackToMainSite = () => {
    const externalUrl = new URL("https://open-platform-redirect.divar.ir/completion");
    window.location.href = externalUrl.toString();
  };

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
      handleBackToMainSite();
    }
  };
  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} isDismissable={true} hideCloseButton={true}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <p className="flex justify-center mb-4">لغو معامله</p>
              <hr></hr>
            </ModalHeader>
            <ModalBody>
              <div className="flex flex-col gap-4 justify-between font-bold">
                <Image src="/logo/frame.png" alt="cancel" width={60} height={60} className="mx-auto py-4" />
                <span>آیا از لغو معامله اطمینان دارید؟</span>
              </div>
            </ModalBody>
            <ModalFooter className="flex justify-center">
              <ActionButton
                buttons={[
                  {
                    text: "لغو معامله",
                    colorType: "cancel",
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

export default CancelModal;
