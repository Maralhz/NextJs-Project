import { Card, CardBody, CardHeader } from "@heroui/react";
import Link from "next/link";

export interface Trade {
  type: "SELL" | "BUY";
  item: string;
  amount: string;
  code: string;
  status: string;
  statusFa: string;
  dataId?: any;
  publicId?:string;
}

const statusColors: Record<string, string> = {
  // Pending / Waiting (Yellow)
  PENDING_CUSTOMER: "bg-yellow",
  PENDING_SALESMAN: "bg-yellow",
  PENDING_APPROVE_SALESMAN: "bg-yellow",
  PENDING_PAYMENT: "bg-yellow",
  PENDING_APPROVED_ORDER_BY_SUPPLY: "bg-yellow",
  PENDING_CUSTOMER_CONFIRMATION: "bg-yellow",

  // In progress / process (Blue)
  IN_DELIVERY_PROCESS: "bg-blue-500",
  DISPUTE: "bg-blue-500",

  // Completed (Green)
  COMPLETED: "bg-green-600",
  CUSTOMER_APPROVED_PRODUCT: "bg-green-600",

  // Canceled / Rejected (Red)
  CANCELED_BY_SELLER: "bg-danger",
  CUSTOMER_REJECTED_PRODUCT: "bg-danger",
  CANCELED: "bg-danger",
  CANCELED_BY_SYSTEM: "bg-danger",
};

const typeColors = {
  BUY: "text-panel-btn",
  SELL: "text-danger",
};
const typeLabels: Record<Trade["type"], string> = {
  BUY: "خرید",
  SELL: "فروش",
};
export default function TradeCard({ trade }: { trade: Trade }) {

  return (
    <Link href={`/order-details/${trade.publicId}`} className="block">
      <Card className="border-hr border min-h-[90px] bg-card px-2 mt-4">
        <CardHeader className="flex flex-row justify-between">
          <p className="text-sm font-semibold truncate max-w-35">
            <span className={typeColors[trade.type]}>{typeLabels[trade.type]}</span> {trade.item}
          </p>
          <div>
            <div className={`text-xs px-4 py-2 text-white rounded-lg truncate max-w-40 ${statusColors[trade.status]}`}>
              {trade.statusFa}
            </div>
          </div>
        </CardHeader>
        <CardBody className="flex flex-row items-center justify-between">
          <div className="flex flex-col text-right gap-1 text-card-info font-semibold">
            <p className="mb-2">مبلغ معامله:</p>
            <p>کد معامله:</p>
          </div>
          <div className="flex flex-col text-left gap-1">
            <span className="text-blue-title font-bold mb-2">
              {trade.amount ? `${Number(trade.amount).toLocaleString("en-US")} ریال` : "-"}
            </span>
            <span className="text-card-info">{trade.code}</span>
          </div>
        </CardBody>
      </Card>
    </Link>
  );
}
