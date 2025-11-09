"use client";

import ActionButton from "@/components/Buttons/ActionButton";
import Link from "next/link";

const PaymentMethod = () => {
  return (
    <main className="flex flex-col min-h-screen">
      <div className="flex-1"></div>
      <div className="px-6 mb-10">
        <Link href="/payment-method">
          <ActionButton
            buttons={[
              {
                text: "تایید",
              },
            ]}
          />
        </Link>
      </div>
    </main>
  );
};

export default PaymentMethod;
