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
          ? "bg-dark-gray"
          : btn.disabled
          ? "bg-gray"
          : "bg-primary";

        return (
          <Button
            key={index}
            type={btn.type ?? "button"}
            className={`${buttonBaseClasses} 
            ${buttons.length > 1 ? "w-1/2" : "w-full"} ${bgColor}`}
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
