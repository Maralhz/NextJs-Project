"use client";

import { UserResponse } from "@/.next/types/api";
import ActionButton from "@/components/ActionButton/ActionButton";
import CheckPhoneModal from "@/components/CheckPhoneModal/CheckPhoneModal";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useUserStore } from "@/stores/useStore";
import { useDisclosure } from "@heroui/modal";
import { addToast } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Loading from "./loading";

export default function Order() {
  const [showError, setShowError] = useState(false);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [isOAuthLoading, setIsOAuthLoading] = useState(false);
  const [state, setState] = useState<string | null>(null);

  const provider = "divar";

  const {
    fetch: createUserFetch,
    error: createUserError,
    data: createUserData,
  } = useDataGetter<UserResponse>({
    url: `users/v1/${provider}/callback-oauth`,
  }); // rest ouath ke azash user information

  const phoneNumber = createUserData?.data?.user?.phone;
  const userId = createUserData?.data?.user?.userId;

  const setCreateUserData = useUserStore((state) => state.setCreateUserData);

  useEffect(() => {
    if (createUserError) {
      addToast({
        title: createUserError,
        color: "danger",
      });
    }
  }, [createUserError]);

  useEffect(() => {
    if (createUserData) {
      setCreateUserData(createUserData); // store OAuth data
    }
  }, [createUserData, setCreateUserData]);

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
    try {
      setIsOAuthLoading(true);
      const { error } = await createUserFetch({ data: { code, state } });
      if (!error) {
        onOpen();
      } else {
        setShowError(true);
      }
    } catch (err) {
      setShowError(true);
    } finally {
      setIsOAuthLoading(false);
    }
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
          <CheckPhoneModal onOpenChange={onOpenChange} isOpen={isOpen} phoneNumber={phoneNumber} userId={userId} orderId={state} />
          {createUserError && showError && (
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
