"use client";

import ActionButton from "@/components/ActionButton/ActionButton";
import Link from "next/link";

export default function Home() {
  return (
    <main className="main-container justify-around">
      <div>
        <h1>Home Page</h1>
        <Link href="/create-order/7315094155128">
          <ActionButton
            buttons={[
              {
                text: "برو به صفحه معامله",
              },
            ]}
          />
        </Link>
      </div>
    </main>
  );
}
