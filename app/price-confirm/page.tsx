import ActionButton from "@/components/Buttons/ActionButton";
import { ArrowRight } from "lucide-react";

const priceConfirmPage = () => {
  return (
      <main className="flex flex-col justify-between min-h-screen">
        <header className="header-details w-full max-w-sm rounded-b-2xl shadow-sm p-4 flex items-center text-right justify-between">
          <div className="flex items-center gap-2">
            <ArrowRight className="w-5 h-5 text-gray-700" />
            <span className="text-gray-800 text-sm">جزئیات</span>
          </div>
          <div className="text-right">
            <h2 className="text-sm font-semibold text-gray-900">
              سه تخته فرش ۱۲ متری ۵۰۰ شانه
            </h2>
            <p className="text-xs text-gray-500">معامله امن از آگهی دیوار</p>
          </div>
        </header>
        <div>
          <div>sadashd</div>
          <div className="px-6 mb-10">
            <ActionButton goNextText="تایید و ادامه" />
          </div>
        </div>
      </main>
  );
};

export default priceConfirmPage;
