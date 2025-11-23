"use client";

import { TRANSACTION_CONFIRMATION_ENDPOINTS } from "@/app/transaction-confirmation/[paymentPublicId]/meta/constants";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useAuthStore } from "@/stores/useAuthStore";
import { addToast, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ActionButton from "../ActionButton/ActionButton";
import { useUserStore } from "@/stores/useStore";
import { IOauthUserData } from "@/.next/types/api";

interface ConfirmModalProps {
  isOpen: boolean;
  onOpenChange: () => void;
  isCustomer?: Boolean;
  params?: any;
}

const ConfirmModal = ({ isOpen, onOpenChange, isCustomer, params }: ConfirmModalProps) => {
  const router = useRouter();
  const { loadToken, accessToken } = useAuthStore();

  useEffect(() => {
    loadToken();
  }, [loadToken]);

  const createUser = useUserStore((state) => state.createUserData) as IOauthUserData | null;

  const divarAcessToken = createUser?.data?.access_token;

  const { fetch, error: errorMessage } = useDataGetter({
    url: TRANSACTION_CONFIRMATION_ENDPOINTS.approveOrder,
    data: { paymentPublicId: params, token: divarAcessToken },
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
      router.push( `/transaction-approved/${params}`);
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
                {isCustomer ? (
                  <span>با توجه به قیمت پیشنهاد شده معامله رو تایید میکنید؟</span>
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
                    onClick: () => handleConfirm(onClose),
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
