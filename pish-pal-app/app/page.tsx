import ActionButton from "@/components/Buttons/ActionButton";
import Image from "next/image";

export default function Home() {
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
        <ActionButton goNextText="متوجه شدم" />
      </div>
    </main>
  );
}
