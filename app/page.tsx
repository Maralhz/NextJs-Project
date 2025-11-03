"use client";

import ActionButton from "@/components/Buttons/ActionButton";
import CustomModal from "@/components/CustomModal/CustomModal";
import { useDataGetter } from "@/hooks/useDataGetter";
import { Alert, useDisclosure } from "@heroui/react";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [showError, setShowError] = useState(false);

  const { fetch: checkNumberFetch, error } = useDataGetter({
    url: "/api/v1/user-service/create",
    method: "POST",
  });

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
        <ActionButton
          goNextText="شروع خرید"
          isDisabled={showError}
          onClick={onOpen}
        />
      </div>
      <CustomModal
        setShowError={setShowError}
        onOpenChange={onOpenChange}
        isOpen={isOpen}
        fetch={checkNumberFetch}
      />
    </main>
  );
}
