"use client";

import ActionButton from "@/components/Buttons/ActionButton";
import Image from "next/image";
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
      "https://weddings-hudson-connections-fare.trycloudflare.com/order"
    );
    externalUrl.searchParams.set("scope", "USER_PHONE USER_ID");
    externalUrl.searchParams.set("state", `${id}`);
    window.location.href = externalUrl.toString();
  };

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
      <div className="px-4">
        <ActionButton
          buttons={[
            {
              text: "شروع خرید",
              onClick: handleStart,
            },
          ]}
        />
      </div>
    </main>
  );
}
