"use client";

import { FC } from "react";
import { Checkbox } from "@/components/ui/checkbox";

interface CheckboxAgreementProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  error?: string;
}

const CheckboxAgreement: FC<CheckboxAgreementProps> = ({
  checked,
  onChange,
  label,
  error,
}) => {
  return (
    <section className="checkbox flex items-center px-6 justify-center gap-6 mt-10">
      <div className="flex flex-row items-center gap-2">
        <Checkbox
          checked={checked}
          onCheckedChange={onChange}
          className={`cursor-pointer ${error ? "text-danger" : ""}`}
        />
        <span
          className={`cursor-pointer ${error ? "text-danger" : ""}`}
          onClick={() => onChange(!checked)}
        >
          {label}
        </span>
      </div>
      {/* {error && <p className="text-danger text-sm mt-1 text-center">{error}</p>} */}
    </section>
  );
};

export default CheckboxAgreement;
