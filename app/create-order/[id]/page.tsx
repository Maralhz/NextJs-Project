"use client";

import ActionButton from "@/components/Buttons/ActionButton";
import Image from "next/image";
import { useParams, useSearchParams } from "next/navigation";

export default function CreateOrder() {
  const { id } = useParams();

  const searchParams = useSearchParams();

  const chat = searchParams.get("chat");

  const handleStart = () => {
    sessionStorage.setItem("oauth_started", "true");

    const externalUrl = new URL(
      "https://oauth.divar.ir/oauth2/auth?response_type=code"
    );
    externalUrl.searchParams.set("client_id", "swamp-root-bell");
    externalUrl.searchParams.set(
      "redirect_uri",
      "https://sitting-seem-ireland-basketball.trycloudflare.com/order"
    );
    externalUrl.searchParams.set(
      "scope",
      `USER_PHONE USER_ID CONVERSATION_SEND_MESSAGE.${chat}`
    );
    externalUrl.searchParams.set("state", `${id}`);
    window.location.href = externalUrl.toString();
  };
  console.log("chat", chat);
  return (
    <main className="create-order main-container justify-around">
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
            برای حفظ امنیت معاملات، از قابلیت «پرداخت امن پیش‌پال» استفاده کنید.
            وجه پرداختی تا زمان تحویل کالا و تأیید سلامت آن، به‌صورت امانت نزد
            پیش‌پال نگهداری می‌شود. پس از تأیید خریدار، مبلغ به حساب فروشنده
            واریز خواهد شد.
          </h3>
          <p className="text-muted font-bold">
            <a className="text-primary">پیش‌پال،</a> پلی بین اعتماد و خرید
            مطمئن.💎
          </p>
        </div>
      </div>
      <div className="sticky-footer">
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
