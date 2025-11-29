"use client";

import ActionButton from "@/components/ActionButton/ActionButton";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/modal";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ORDER_STATUS_OPTIONS } from "./meta/constants";
interface FilterModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (filters: { productTitle: string; orderTransactionCode: string; status: string }, count?: number) => void;
}

export default function FilterModal({ isOpen, onOpenChange, onApply }: FilterModalProps) {
  const [productTitle, setProductTitle] = useState("");
  const [coding, setCoding] = useState("");
  const [status, setStatus] = useState("");

  const handleApply = (onClose: () => void) => {
    const filters = {
      productTitle,
      orderTransactionCode: coding,
      status,
    };

    const activeCount = Object.values(filters).filter((v) => v && v !== "").length;

    onApply({ productTitle, orderTransactionCode: coding, status }, activeCount);
    onClose();
  };
  const handleClear = () => {
    setProductTitle("");
    setCoding("");
    setStatus("");

    onApply({
      productTitle: "",
      orderTransactionCode: "",
      status: "",
    });
  };

  const {
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      status: undefined,
      coding: "",
      productTitle: "",
    },
  });

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} isDismissable={false} hideCloseButton={false}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <p className="flex justify-center mb-4">فیلتر</p>
              <hr></hr>
            </ModalHeader>
            <ModalBody className="flex flex-col gap-4">
              <form className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="title">عنوان معامله</Label>

                  <Controller
                    name="productTitle"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        className="border-hr bg-card py-6 text-sm"
                        placeholder="جستجو..."
                        value={productTitle}
                        onChange={(e) => setProductTitle(e.target.value)}
                      />
                    )}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="coding">کد معامله</Label>
                  <Controller
                    name="coding"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        className="border-hr bg-card py-6 text-sm"
                        placeholder="جستجو..."
                        value={coding}
                        type="number"
                        onChange={(e) => setCoding(e.target.value)}
                      />
                    )}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="status">وضعیت معامله</Label>
                  <Controller
                    name="status"
                    control={control}
                    render={({ field }) => (
                      <Select value={status} onValueChange={(val) => setStatus(val)}>
                        <SelectTrigger className="w-full py-6 border-hr bg-card" dir="rtl">
                          <SelectValue placeholder="وضعیت معامله را برای فیلترینگ انتخاب کنید" className="text-center" />
                        </SelectTrigger>
                        <SelectContent className="border-none bg-white shadow-md">
                          <SelectGroup dir="rtl">
                            {ORDER_STATUS_OPTIONS.map((s) => (
                              <SelectItem key={s.value} value={s.value} className="cursor-pointer data-highlighted:bg-very-light-gray py-4">
                                {s.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
              </form>
            </ModalBody>

            <ModalFooter className="flex justify-center">
              <ActionButton
                buttons={[
                  {
                    text: "حذف فیلترها",
                    colorType: "cancel",
                    onClick: () => handleClear(),
                  },
                  {
                    text: "اعمال فیلتر",
                    onClick: () => handleApply(onClose),
                  },
                ]}
              />
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
