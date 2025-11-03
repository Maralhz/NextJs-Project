"use client";

import ActionButton from "@/components/Buttons/ActionButton";
import { Button } from "@/components/ui/button";
import { useDataGetter } from "@/hooks/useDataGetter";
import {
  Alert,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [showError, setShowError] = useState(false);

  const { fetch, error } = useDataGetter({
    url: "/api/v1/user-service/create",
    method: "POST",
    // data: "jksadhjashd"
    // token,
  });

  useEffect(() => {
    if (!error) return;
    const timeout = setTimeout(() => {
      setShowError(true);
    }, 0);
    return () => clearTimeout(timeout);
  }, [error]);

  return (
    <main className="flex flex-col justify-around min-h-screen">
      <div>
        <Image
          src="/logo/logo_B.png"
          alt="logo"
          width={254}
          height={254}
          className="mx-auto"
        />
        <div className="px-6">
          <>
            <h3 className="title-header">
              برای جلوگیری از کلاهبرداری، از ویژگی «پرداخت امن پیش‌پال» استفاده
              کن. پول تا وقتی کالا رو تحویل نگیری و از سالم بودنش مطمئن نشی، نزد
              پیش‌پال امانت می‌مونه. بعد از تأیید، پیش‌پال پول رو به حساب
              فروشنده منتقل می‌کنه.
            </h3>
            {error && showError && (
              <div className="flex items-center justify-center w-full">
                <div className="flex justify-center mt-10">
                  <Alert
                    color="danger"
                    title={error as React.ReactNode}
                    className="max-w-md"
                  />
                </div>
              </div>
            )}
          </>
        </div>
      </div>
      <div className="px-6">
        <ActionButton goNextText="شروع خرید" isDisabled={showError} onClick={onOpen}/>
      </div>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} isDismissable={false} >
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
                    09381111111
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
                    await fetch();
                    onClose();
                  }}
                >
                  متوجه شدم
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </main>
  );
}
