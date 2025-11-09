"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Props {
  id: string;
  label?: string;
  min?: number;
  max?: number;
  unit?: string; // e.g., "تومان"
  className?: string;
  value?: number; // optional initial value
  onValueChange?: (value: number) => void; // callback when value changes
}

const ValidatedNumberInput = ({
  id,
  label,
  min = 0,
  max = Number.MAX_SAFE_INTEGER,
  unit = "",
  className = "",
  value: initialValue,
  onValueChange,
}: Props) => {
  const [internalValue, setInternalValue] = useState(
    initialValue ? initialValue.toLocaleString("en-US") : ""
  );

  // Numeric value for validation
  const numericValue = Number(internalValue.replace(/\D/g, ""));

  const error =
    numericValue < min
      ? `حداقل ${min.toLocaleString("en-US")} ${unit} مجاز است`
      : numericValue > max
      ? `حداکثر ${max.toLocaleString("en-US")} ${unit} مجاز است`
      : "";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const onlyNumbers = e.target.value.replace(/\D/g, "");
    const formatted = onlyNumbers === "" ? "" : Number(onlyNumbers).toLocaleString("en-US");
    setInternalValue(formatted);

    // send numeric value to parent if valid
    if (onValueChange) onValueChange(Number(onlyNumbers));
  };

  const setValue = (num: number) => {
    const formatted = num.toLocaleString("en-US");
    setInternalValue(formatted);
    if (onValueChange) onValueChange(num);
  };

  return {
    input: (
      <div className="flex flex-col w-full gap-1">
        {label && <Label htmlFor={id}>{label}</Label>}
        <div className="relative w-full">
          {unit && (
            <span className="absolute left-4 top-1/2 -translate-y-1/2">{unit}</span>
          )}
          <Input
            id={id}
            value={internalValue}
            onChange={handleChange}
            className={`${className} ${error ? "border-red-500" : ""}`}
          />
        </div>

        {!error && (
          <p className="text-muted-foreground text-sm mt-0">
            حداقل {min.toLocaleString("en-US")} {unit} - حداکثر {max.toLocaleString("en-US")}{" "}
            {unit}
          </p>
        )}

        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>
    ),
    setValue,
    numericValue,
  };
};

export default ValidatedNumberInput;
