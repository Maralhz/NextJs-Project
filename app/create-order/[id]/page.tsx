"use client";

import ActionButton from "@/components/Buttons/ActionButton";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function CreateOrder() {
  const { id } = useParams();
  const handleStart = () => {
    sessionStorage.setItem("oauth_started", "true");

    const externalUrl = new URL(
      "https://oauth.divar.ir/oauth2/auth?response_type=code"
    );
    externalUrl.searchParams.set("client_id", "swamp-root-bell");
    externalUrl.searchParams.set(
      "redirect_uri",
      "https://ink-ages-contributed-chronic.trycloudflare.com/order"
    );
    externalUrl.searchParams.set("scope", "USER_PHONE USER_ID");
    externalUrl.searchParams.set("state", `${id}`);
    window.location.href = externalUrl.toString();
  };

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
          </>
        </div>
      </div>
      <div className="px-6">
        <ActionButton
          buttons={[
            {
              text: "شروع خرید",
              onClick: handleStart,
            },
          ]}
        />
        {/* <Link href="/order">
          <ActionButton goNextText="شروع خرید" />
        </Link> */}
      </div>
    </main>
  );
}
