"use client";

import { Spinner } from "@heroui/react";

export default function LoadingPage() {
  return (
    <div className="flex items-center justify-center h-screen pb-10 bg-background/50 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-3">
        <Spinner className="w-16 h-16 animate-spin text-primary" />
        <p className="text-muted-foreground text-base">در حال بارگذاری...</p>
      </div>
    </div>
  );
}
