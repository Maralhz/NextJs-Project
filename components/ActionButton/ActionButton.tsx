"use client";

import { ReactNode } from "react";
import { Button } from "../ui/button";

interface ActionButtonItem {
  text?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  colorType?: "back" | "cancel" | "panel";
  customClass?: string;
  width?: string;
}

interface Props {
  buttons: ActionButtonItem[];
  smallSize?: boolean;
  className?: string;
}

const ActionButton = ({ buttons, smallSize, className }: Props) => {
  const buttonBaseClasses = `px-4 ${smallSize ? "py-2" : "py-6"} text-[18px] cursor-pointer`;

  return (
    <div className={`flex flex-row gap-2 justify-around w-full ${className ?? ""}`}>
      {buttons.map((btn, index) => {
        let bgClass = "";

        if (btn.disabled) {
          bgClass = "bg-gray cursor-not-allowed";
        } else if (btn.colorType === "back") {
          bgClass = "bg-gray hover:bg-dark-gray";
        } else if (btn.colorType === "cancel") {
          bgClass = "bg-danger hover:bg-cancel";
        } else if (btn.colorType === "panel") {
          bgClass = "bg-panel-btn hover:bg-cyan";
        } else {
          bgClass = "primary-gradient"; // default
        }

        if (btn.customClass) {
          bgClass += ` ${btn.customClass}`;
        }

        // === Width Logic ===
        let widthClass = btn.width || "w-full"; // priority: explicit width

        if (!btn.width) {
          if (buttons.length === 1) {
            widthClass = "w-full";
          } else if (buttons.length === 2) {
            widthClass = index === 0 ? "w-1/3" : "w-2/3";
          } else if (buttons.length === 3) {
            widthClass = "w-1/3";
          }
        }
        const combinedClassName = [
          buttonBaseClasses,
          widthClass,
          bgClass,
          btn.customClass, // user override last = highest priority
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <Button
            key={index}
            type={btn.type ?? "button"}
            className={combinedClassName}
            onClick={btn.onClick}
            disabled={btn.disabled}
          >
            {btn.icon && btn.iconPosition === "left" && <span className="mr-2">{btn.icon}</span>}
            {btn.text}
            {btn.icon && btn.iconPosition === "right" && <span className="ml-2">{btn.icon}</span>}
          </Button>
        );
      })}
    </div>
  );
};

export default ActionButton;
