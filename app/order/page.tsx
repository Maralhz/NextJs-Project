"use client";

import ActionButton from "@/components/Buttons/ActionButton";
import CustomModal from "@/components/CustomModal/CustomModal";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useUserStore } from "@/stores/useStore";
import { useDisclosure } from "@heroui/modal";
import { Alert, Spinner } from "@heroui/react";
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
  });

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
  });

  const setUserData = useUserStore((state) => state.setUserData);
  useEffect(() => {
    if (userData) {
      setUserData(userData); 
    }
  }, [userData, setUserData]);

  // useEffect(() => {
  //      onOpen();
  // })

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
            <Link href="/create-order/2432629455035">
              {/* <ActionButton goNextText="برگشت به دیوار" /> */}
            </Link>
          </div>
        </>
      )}
    </main>
  );
}
