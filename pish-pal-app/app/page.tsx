import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Image src="/logo/logo_B.png" alt="logo" width={254} height={254} className="mx-auto"/>
      <div className="col-12 mt-10">
        <h3 className="title-header">
          برای جلوگیری از کلاهبرداری، از ویژگی «پرداخت امن پیش‌پال» استفاده کن.
          پول تا وقتی کالا رو تحویل نگیری و از سالم بودنش مطمئن نشی، نزد پیش‌پال
          امانت می‌مونه. بعد از تأیید، پیش‌پال پول رو به حساب فروشنده منتقل
          می‌کنه.
        </h3>
      </div>
    </main>
  );
}
