"use client";

import { FC } from "react"; // ??
import { Input } from "../ui/input";
import { Button } from "../ui/button";

interface InfoItem {
  label: string;
  value: string | number | undefined;
}

interface InfoItemListProps {
  items: InfoItem[];
}

const InfoItemList: FC<InfoItemListProps> = ({ items }) => {
  return (
    <section className="information mt-6 flex gap-2 flex-col p-2 font-bold text-secondary-foreground">
      {items.map((item, idx) => (
        <div key={idx}>
          <div className="flex flex-row justify-between px-4 mb-4 whitespace-nowrap gap-20">
            <p>{item.label}</p>
            <p className="truncate max-w-[100px]">{item.value}</p>
          </div>
          <hr className="text-hr" />
        </div>
      ))}
      <div className="flex flex-row justify-between pr-4 items-center">
        <p className="w-3/4 text-start">کد تخفیف:</p>
        <div className="flex flex-row gap-1">
          <Input className="w-2/3" />
          <Button>اعمال</Button>
        </div>
      </div>
    </section>
  );
};

export default InfoItemList;
