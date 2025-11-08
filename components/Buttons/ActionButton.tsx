"use client";

import { ReactNode } from "react";
import { Button } from "../ui/button";

interface ActionButtonItem {
  text?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  onClick?: () => void;
  disabled?: boolean;
}

interface Props {
  buttons: ActionButtonItem[]; // can be one or more buttons
  smallSize?: boolean;
}

const ActionButton = ({ buttons, smallSize }: Props) => {
  const buttonBaseClasses = `px-4 ${smallSize ? "py-2" : "py-6"} text-[18px]`;

  return (
    <div className="flex flex-row gap-2 justify-around w-full">
      {buttons.map((btn, index) => (
        <Button
          key={index}
          className={`${buttonBaseClasses} ${buttons.length > 1 ? "w-1/2" : "w-full"}`}
          onClick={btn.onClick}
          disabled={btn.disabled}
          style={{
            backgroundColor: btn.disabled ? "var(--Header-gray)" : "",
          }}
        >
          {btn.icon && btn.iconPosition === "left" && btn.icon}
          {btn.text}
          {btn.icon && btn.iconPosition === "right" && btn.icon}
        </Button>
      ))}
    </div>
  );
};

export default ActionButton;