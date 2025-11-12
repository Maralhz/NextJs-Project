"use client";

import { ReactNode } from "react";
import { Button } from "../ui/button";

interface ActionButtonItem {
  text?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  onClick?: () => void;
  disabled?: boolean;
  isBackButton?: boolean;
  type?: "button" | "submit" | "reset";
  isCancelButton?: boolean;
}

interface Props {
  buttons: ActionButtonItem[];
  smallSize?: boolean;
}

const ActionButton = ({ buttons, smallSize }: Props) => {
  const buttonBaseClasses = `px-4 ${smallSize ? "py-2" : "py-6"} text-[18px]`;

  return (
    <div className="flex flex-row gap-2 justify-around w-full">
      {buttons.map((btn, index) => {
        const bgColor = btn.isBackButton
          ? "bg-gray hover:bg-dark-gray"
          : btn.disabled
          ? "bg-gray"
          :btn.isCancelButton 
          ? "bg-danger hover:bg-cancel"
          : "bg-primary";

        // Determine width
        let widthClass = "w-full"; // default
        if (buttons.length === 2) {
          const hasBackButton = buttons.some((b) => b.isBackButton || b.isCancelButton);
          if (hasBackButton) {
            widthClass = btn.isBackButton || btn.isCancelButton ? "w-1/3" : "w-2/3";
          } else {
            widthClass = "w-1/2";
          }
        }

        return (
          <Button
            key={index}
            type={btn.type ?? "button"}
            className={`${buttonBaseClasses} ${widthClass} ${bgColor}`}
            onClick={btn.onClick}
            disabled={btn.disabled}
          >
            {btn.icon && btn.iconPosition === "left" && (
              <span className="mr-2">{btn.icon}</span>
            )}
            {btn.text}
            {btn.icon && btn.iconPosition === "right" && (
              <span className="ml-2">{btn.icon}</span>
            )}
          </Button>
        );
      })}
    </div>
  );
};

export default ActionButton;
