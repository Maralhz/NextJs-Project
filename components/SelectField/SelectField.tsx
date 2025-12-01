import { Controller } from "react-hook-form";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

interface SelectFieldProps {
  name: string;
  control: any;
  label: string;
  options: { value: string; label: string }[];
  defaultValue?: string;
  rules?: any; // add rules here
  placeholder?: string;
  disabled?: boolean;
  itemClassName?: string;
  labelStyle?: string;
  width?: string;
  className?: string;
}

export const SelectField = ({
  name,
  control,
  label,
  options,
  defaultValue,
  rules,
  placeholder,
  disabled,
  itemClassName,
  labelStyle,
  width,
  className,
}: SelectFieldProps) => (
  <Controller
    name={name}
    control={control}
    rules={rules}
    render={({ field }) => (
      <div className={`flex flex-col gap-2 ${width || "w-full"}`}>
        <Label className={`px-1 ${labelStyle ? labelStyle : "text-secondary-foreground font-bold"}`}>{label}</Label>
        <Select onValueChange={field.onChange} value={field.value || defaultValue} disabled={disabled}>
          <SelectTrigger className={`w-full py-6 border-hr bg-card ${className}`} dir="rtl">
            <SelectValue placeholder={placeholder || label} className="text-center" />
          </SelectTrigger>
          <SelectContent className="border-none bg-white shadow-md">
            <SelectGroup dir="rtl">
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value} className={`py-3 cursor-pointer ${itemClassName || ""}`}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    )}
  />
);
