"use client";

import { Alert } from "@heroui/react";

interface NotificationProps {
  title: any;
  color?:
    | "default"
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "danger";
  className?: string;
  fixed?: boolean; // Optional prop for fixed positioning
}

const Notification = ({
  title,
  color = "danger",
  className = "",
  fixed = false,
}: NotificationProps) => {
  return (
    <div
      className={`${
        fixed
          ? "fixed top-4 left-1/2 -translate-x-1/2 z-50 animate-slide-down"
          : "flex justify-center mt-2"
      }`}
    >
      <Alert
        color={color}
        title={title}
        className={`shadow-lg rounded-xl px-4 py-3 text-sm max-w-sm w-[90vw] sm:w-auto text-center ${className}`}
      />
    </div>
  );
};

export default Notification;
