"use client";

import ActionButton from "@/components/Buttons/ActionButton";
import CustomModal from "@/components/CustomModal/CustomModal";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useUserStore } from "@/stores/useStore";
import { useDisclosure } from "@heroui/modal";
import { Alert, Spinner } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
interface UserResponse {
  data: {
    user: {
      phone: string;
      userId: string;
    };
  };
}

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
    method: "POST",
  }); // rest ouath ke azash user information

  const phoneNumber = createUserData?.data?.user?.phone;
  const userId = createUserData?.data?.user?.userId;

  const {
    fetch: userFetch,
    error: userError,
    data: userData,
  } = useDataGetter({
    url: `orders/v1/${provider}/divar-order-update-user`,
    method: "POST",
    data: {
      userId: userId,
      phoneNumber: phoneNumber,
      orderId: state,
    },
  }); //data = accesstoken ke baraye har taiid baraye divar estefade mishe

  const setCreateUserData = useUserStore((state) => state.setCreateUserData);
  const setUserData = useUserStore((state) => state.setUserData);

  useEffect(() => {
    if (createUserData) {
      setCreateUserData(createUserData); // store OAuth data
    }
  }, [createUserData, setCreateUserData]);

  // After userFetch API completes
  useEffect(() => {
    if (userData) {
      setUserData(userData); // store order update data
    }
  }, [userData, setUserData]);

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
  if (isOAuthLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <Spinner color="primary" size="lg" />
        <p className="mt-4 text-gray-600 text-sm">در حال بررسی اطلاعات...</p>
      </div>
    );
  }

  return (
    <main className="flex flex-col justify-around min-h-screen">
      <div className="px-4">
        <Image
          src="/logo/logo_B.png"
          alt="logo"
          width={254}
          height={254}
          className="mx-auto"
        />
        <div className="flex flex-col justify-around gap-10">
          <h3 className="title-header mb-8">
            برای جلوگیری از کلاهبرداری، از ویژگی «پرداخت امن پیش‌پال» استفاده
            کن. پول تا وقتی کالا رو تحویل نگیری و از سالم بودنش مطمئن نشی، نزد
            پیش‌پال امانت می‌مونه. بعد از تأیید، پیش‌پال پول رو به حساب فروشنده
            منتقل می‌کنه.
          </h3>
          <p className="text-muted font-bold">
            <a className="text-primary">پیش‌پال،</a> پلی بین اعتماد و خرید
            مطمئن.💎
          </p>
        </div>
      </div>
      <CustomModal
        setShowError={setShowError}
        onOpenChange={onOpenChange}
        isOpen={isOpen}
        phoneNumber={phoneNumber}
        fetch={userFetch}
        userError={userError}
      />
      {createUserError && showError && (
        <>
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 animate-slide-down">
            <Alert
              color="danger"
              title={createUserError}
              className="shadow-lg rounded-xl px-4 py-3 text-sm max-w-sm w-[90vw] sm:w-auto"
            />
          </div>
          <div>
            <Link
              href="/create-order/2432629455035"
              className="block w-full p-6"
            >
              <ActionButton
                buttons={[
                  {
                    text: "برگشت به دیوار",
                  },
                ]}
              />
            </Link>
          </div>
        </>
      )}
    </main>
  );
}
