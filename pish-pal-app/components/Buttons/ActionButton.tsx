"use client";

import { Button } from "../ui/button";

interface Props {
  goNextText?: string;
  hasMoreButtons?: boolean;
  goBackText?: string;
}

const ActionButton = ({ goNextText, hasMoreButtons, goBackText }: Props) => {
  return (
    <>
      <Button
        className={`px-4 py-3 ${hasMoreButtons ? "w-50" : "w-full"}`}
        onClick={() => console.log("object")}
      >
        {goNextText}
      </Button>
      {hasMoreButtons && <Button>{goBackText}</Button>}
    </>
  );
};

export default ActionButton;
