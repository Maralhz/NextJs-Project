import { FC } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

interface RadioOption {
  value: any;
  label: string;
  description: string;
  disabled?: boolean;
}

interface CustomRadioGroupProps {
  value: any;
  onChange: (value: string) => void;
  options: RadioOption[];
  error?: string;
}

const CustomRadioGroup: FC<CustomRadioGroupProps> = ({ value, onChange, options, error }) => {
  return (
    <section className="radio-btns flex flex-col px-2 overflow-hidden mt-10">
      {/* {error && <p className="text-danger mb-2">{error}</p>}s */}
      <RadioGroup dir="rtl" className="flex flex-col gap-4 mt-4" value={value} onValueChange={onChange}>
        {options.map((option) => (
          <Label htmlFor={option.value} key={option.value} className={`cursor-pointer ${option.disabled ? "opacity-50 cursor-not-allowed" : ""}`}>
            <div
              className={`flex flex-col p-4 border rounded-lg transition-colors
                ${error ? "border-danger bg-light-danger" : value === option.value ? "border-primary bg-blue-50" : "border-light-gray hover:bg-very-light-gray"}`}
            >
              <div className="flex items-center gap-2">
                <RadioGroupItem value={option.value} id={option.value} disabled={option.disabled} />
                <span className="text-medium font-semibold text-blue-title">{option.label}</span>
              </div>
              <p className="text-sm mt-1 pr-6 text-right text-secondary-foreground">{option.description}</p>
            </div>
          </Label>
        ))}
      </RadioGroup>
    </section>
  );
};

export default CustomRadioGroup;
