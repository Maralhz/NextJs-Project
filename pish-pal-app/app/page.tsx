"use client";

import ActionButton from "@/components/Buttons/ActionButton";
import { Button } from "@/components/ui/button";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/react";
import Image from "next/image";
import { useEffect } from "react";

export default function Home() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

// const newUser = await apiRequest({
//   url: "/api/users",
//   method: "POST",
//   data: { name: "Maral", email: "maral@example.com" },
// });

  useEffect(() => {
    onOpen();
  }, [onOpen]);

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
          <h3 className="title-header">
            برای جلوگیری از کلاهبرداری، از ویژگی «پرداخت امن پیش‌پال» استفاده
            کن. پول تا وقتی کالا رو تحویل نگیری و از سالم بودنش مطمئن نشی، نزد
            پیش‌پال امانت می‌مونه. بعد از تأیید، پیش‌پال پول رو به حساب فروشنده
            منتقل می‌کنه.
          </h3>
        </div>
      </div>
      <div className="px-6">
        <ActionButton goNextText="شروع خرید" />
      </div>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} isDismissable={false}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <p className="flex"> شماره موبایل</p>
              </ModalHeader>
              <ModalBody>
                <p className="font-semibold">با این شماره وارد شدید</p>
                <div className="number-box" color="primary">
                  09381111111
                </div>
                <p className="mb-8">
                  واریز و برداشت وجه معامله٬ فقط از طریق حساب بانکی متعلق به
                  همین شماره امکان پذیر است
                </p>
              </ModalBody>
              <ModalFooter className="flex justify-center my-4">
                {/* ✅ Clicking this closes the modal */}
                <Button color="primary" onClick={onClose} className="w-full">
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
