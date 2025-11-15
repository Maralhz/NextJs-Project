import { useCallback } from "react";

// Mapping Persian/Arabic digits to English
const persianDigitMap: Record<string, string> = {
  "۰": "0",
  "۱": "1",
  "۲": "2",
  "۳": "3",
  "۴": "4",
  "۵": "5",
  "۶": "6",
  "۷": "7",
  "۸": "8",
  "۹": "9",
  "٠": "0", // Arabic
  "١": "1",
  "٢": "2",
  "٣": "3",
  "٤": "4",
  "٥": "5",
  "٦": "6",
  "٧": "7",
  "٨": "8",
  "٩": "9",
};

// Defensive conversion
const convertPersianToEnglish = (value?: string | null) =>
  value?.replace(/[۰-۹٠-٩]/g, (d) => persianDigitMap[d] ?? d) ?? "";

export const useRialInput = () => {
  // Format number with thousand separators
  const formatRial = useCallback((value: number | string | undefined | null) => {
    const raw =
      typeof value === "number"
        ? value.toString()
        : convertPersianToEnglish(value).replace(/\D/g, "");
    return raw ? Number(raw).toLocaleString("en-US") : "";
  }, []);

  // Handle input changes
  const handleRialInputChange = useCallback(
    (
      e: React.ChangeEvent<HTMLInputElement>,
      fieldOnChange: (val: number) => void
    ) => {
      const numericValue = Number(
        convertPersianToEnglish(e.target.value).replace(/\D/g, "")
      );
      fieldOnChange(numericValue);
    },
    []
  );

  return { formatRial, handleRialInputChange };
};
