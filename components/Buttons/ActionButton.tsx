"use client";

import { Button } from "../ui/button";

interface Props {
  goNextText?: string;
  hasMoreButtons?: boolean;
  goBackText?: string;
  isDisabled?: boolean;
  onClick?: () => void;
}

const ActionButton = ({
  goNextText,
  hasMoreButtons,
  goBackText,
  isDisabled,
  onClick,
}: Props) => {
  return (
    <>
      <Button
        className={`px-4 py-6 ${hasMoreButtons ? "w-50" : "w-full"}`}
        onClick={onClick}
        disabled={isDisabled}
        style={{
          backgroundColor: isDisabled ? "var(--Header-gray)" : "",
          fontSize: "18px",
        }}
      >
        {goNextText}
      </Button>
      {hasMoreButtons && <Button>{goBackText}</Button>}
    </>
  );
};

export default ActionButton;
