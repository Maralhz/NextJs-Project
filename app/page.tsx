"use client";

import ActionButton from "@/components/Buttons/ActionButton";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col justify-around min-h-screen">
      <div>
        <h1>Home Page</h1>
        <Link href="/create-order/2432629455035">
          <ActionButton goNextText="برو به صفحه معامله" />
        </Link>
      </div>
    </main>
  );
}
