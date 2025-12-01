"use client";

import ActionButton from "@/components/ActionButton/ActionButton";
import CheckPhoneModal from "@/components/CheckPhoneModal/CheckPhoneModal";
import { useUserStore } from "@/stores/useStore";
import { useDisclosure } from "@heroui/modal";
import { addToast } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getOauth } from "../actions/oauth/divar/getOuath";
import Loading from "./loading";

export default function Order() {
  const [showError, setShowError] = useState(false);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [isOAuthLoading, setIsOAuthLoading] = useState(false);
  const [state, setState] = useState<string | null>(null);

  const setCreateUserData = useUserStore((state) => state.setCreateUserData);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    const state = params.get("state");

    setState(state);

    const alreadyHandled = sessionStorage.getItem("oauth_handled");

    if (code && state && !alreadyHandled) {
      sessionStorage.removeItem("oauth_started");
      handleSendParamsToBackend(code, state);
    }
  }, []);

  const handleSendParamsToBackend = async (code: string, state: string) => {
    setIsOAuthLoading(true);

    const result = await getOauth({ code, state });

    if (result.error) {
      setShowError(true);
      addToast({ title: result.error, color: "danger" });
      setIsOAuthLoading(false);
      return;
    }

    // Save safe user data in Zustand
    setCreateUserData(result.data);

    // Open the phone modal
    onOpen();

    setIsOAuthLoading(false);
  };

  const handleBackToMainSite = () => {
    const externalUrl = new URL("https://open-platform-redirect.divar.ir/completion");
    window.location.href = externalUrl.toString();
  };

  return (
    <>
      {isOAuthLoading ? (
        <Loading />
      ) : (
        <main className="order main-container justify-around">
          <div className="px-4">
            <Image src="/logo/logo_B.png" alt="logo" width={254} height={254} className="mx-auto" />
            <div className="flex flex-col justify-around gap-10">
              <h3 className="title-header mb-8">
                برای حفظ امنیت معاملات، از قابلیت «پرداخت امن پیش‌پال» استفاده کنید. وجه پرداختی تا زمان تحویل کالا و تأیید سلامت آن،
                به‌صورت امانت نزد پیش‌پال نگهداری می‌شود. پس از تأیید خریدار، مبلغ به حساب فروشنده واریز خواهد شد.
              </h3>
              <p className="text-muted font-bold">
                <a className="text-primary">پیش‌پال،</a> پلی بین اعتماد و خرید مطمئن.💎
              </p>
            </div>
          </div>
          <CheckPhoneModal onOpenChange={onOpenChange} isOpen={isOpen} orderId={state} />
          {showError && (
            <>
              <div>
                <Link href="/create-order/2432629455035" className="block w-full p-6">
                  <ActionButton
                    buttons={[
                      {
                        text: "برگشت به دیوار",
                        colorType: "back",
                        onClick: () => handleBackToMainSite(),
                      },
                    ]}
                  />
                </Link>
              </div>
            </>
          )}
        </main>
      )}
    </>
  );
}
