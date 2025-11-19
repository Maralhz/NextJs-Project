"use client";

import { Spinner } from "@heroui/react";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <Spinner color="primary" size="lg" />
      <p className="mt-4 text-gray-600 text-sm">در حال بارگذاری...</p>
    </div>
  );
}