export const formatMoney = (amount: number) => `BDT ${amount.toLocaleString("en-BD")}`;

export const formatDate = (value: Date) => value.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
