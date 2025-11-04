"use client";

import ActionButton from "@/components/Buttons/ActionButton";
import CustomModal from "@/components/CustomModal/CustomModal";
import { useDataGetter } from "@/hooks/useDataGetter";
import { Alert, Spinner, useDisclosure } from "@heroui/react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
interface UserResponse {
  data: {
    user: {
      phone: string;
    };
  };
}

export default function CreateOrder() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [showError, setShowError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(false);
  const [isOAuthLoading, setIsOAuthLoading] = useState(false);

  const provider = "divar";
  
  const { id } = useParams();

  const { fetch: checkNumberFecth, error } = useDataGetter({
    url: "users/api/v1/user-service/create",
    method: "POST",
  });

  const {
    fetch: createUserFetch,
    error: createUserError,
    data: userData,
  } = useDataGetter<UserResponse>({
    url: `users/api/v1/${provider}/callback-oauth`,
    method: "POST",
  });

  const phoneNumber = userData?.data?.user?.phone;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    const state = params.get("state");
    const started = sessionStorage.getItem("oauth_started");

    if (code && state && started) {
      setIsOAuthLoading(true);
      sessionStorage.removeItem("oauth_started");
      handleSendParamsToBackend(code, state);
    }
  }, []);

  const handleSendParamsToBackend = async (code: string, state: string) => {
    try {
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

  const handleStart = () => {
    setButtonDisabled(true);
    setLoading(true);
    sessionStorage.setItem("oauth_started", "true");

    const externalUrl = new URL(
      "https://oauth.divar.ir/oauth2/auth?response_type=code"
    );
    externalUrl.searchParams.set("client_id", "swamp-root-bell");
    externalUrl.searchParams.set(
      "redirect_uri",
      "https://carmela-postmycotic-compulsively.ngrok-free.dev/order"
    );
    externalUrl.searchParams.set("scope", "USER_PHONE USER_ID");
    externalUrl.searchParams.set("state", `${id}`);
    window.location.href = externalUrl.toString();
  };

  if (isOAuthLoading) {
    return (
      <main className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Spinner color="primary" size="lg" />
          <p className="mt-4 text-gray-600">در حال ورود به حساب کاربری...</p>
        </div>
      </main>
    );
  }

  const showIntro = !phoneNumber && !isOAuthLoading;

  return (
    <main className="flex flex-col justify-around min-h-screen">
      {showIntro && (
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
                برای جلوگیری از کلاهبرداری، از ویژگی «پرداخت امن پیش‌پال»
                استفاده کن. پول تا وقتی کالا رو تحویل نگیری و از سالم بودنش
                مطمئن نشی، نزد پیش‌پال امانت می‌مونه. بعد از تأیید، پیش‌پال پول
                رو به حساب فروشنده منتقل می‌کنه.
              </h3>
              {(error || createUserError) && showError && (
                <div className="flex items-center justify-center w-full">
                  <div className="flex justify-center mt-10">
                    <Alert
                      color="danger"
                      title={(error || createUserError) as React.ReactNode}
                      className="max-w-md"
                    />
                  </div>
                </div>
              )}
            </>
          </div>
        </div>
      )}
      {showIntro && (
        <div className="px-6">
          <ActionButton
            goNextText="شروع خرید"
            isDisabled={
              loading || showError || buttonDisabled || isOAuthLoading
            }
            onClick={handleStart}
          />
        </div>
      )}
      {showError && (
        <div className="px-6">
          <ActionButton
            goNextText="تلاش مجدد"
            isDisabled={!showError || isOAuthLoading}
            onClick={handleStart}
          />
        </div>
      )}
      {!showIntro && (
        <CustomModal
          setShowError={setShowError}
          onOpenChange={onOpenChange}
          isOpen={isOpen}
          fetch={checkNumberFecth}
          phoneNumber={phoneNumber}
        />
      )}
    </main>
  );
}
