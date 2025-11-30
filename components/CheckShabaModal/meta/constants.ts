export const persianMonths = [
    { label: "فروردین", value: "farvardin" },
    { label: "اردیبهشت", value: "ordibehesht" },
    { label: "خرداد", value: "khordad" },
    { label: "تیر", value: "tir" },
    { label: "مرداد", value: "mordad" },
    { label: "شهریور", value: "shahrivar" },
    { label: "مهر", value: "mehr" },
    { label: "آبان", value: "aban" },
    { label: "آذر", value: "azar" },
    { label: "دی", value: "day" },
    { label: "بهمن", value: "bahman" },
    { label: "اسفند", value: "esfand" },
];

export const persianDays = Array.from({ length: 31 }, (_, i) => ({
    label: (i + 1).toString(),
    value: (i + 1).toString(),
}));

export const persianYears = Array.from({ length: 100 }, (_, i) => {
    const year = 1301 + i; // 1300 → 1399
    return { label: year.toString(), value: year.toString() };
});