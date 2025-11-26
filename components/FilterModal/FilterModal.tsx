"use client";

import { useState } from "react";
import { Modal, ModalContent, ModalBody, ModalFooter, ModalHeader } from "@heroui/modal";
import ActionButton from "@/components/ActionButton/ActionButton";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Controller, useForm } from "react-hook-form";
interface FilterModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (filters: { search1: string; search2: string; status: string }) => void;
}

export default function FilterModal({ isOpen, onOpenChange, onApply }: FilterModalProps) {
  const [search1, setSearch1] = useState("");
  const [search2, setSearch2] = useState("");
  const [status, setStatus] = useState(""); // single select

  const handleApply = (onClose: () => void) => {
    onApply({ search1, search2, status });
    onClose();
  };

  const {
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      status: undefined,
      coding: "",
    },
  });

  const onSubmit = async () => {};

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
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="title">عنوان معامله</Label>

                  <Controller
                    name="coding"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        className="border-hr bg-card py-6 text-gray text-sm"
                        placeholder="جستجو..."
                        value={search1}
                        onChange={(e) => setSearch1(e.target.value)}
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
                        className="border-hr bg-card py-6 text-gray text-sm"
                        placeholder="جستجو..."
                        value={search2}
                        type="number"
                        onChange={(e) => setSearch2(e.target.value)}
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
                            <SelectItem value="ACTIVE">درحال معامله</SelectItem>
                            <SelectItem value="EXPIRED">منقضی شده</SelectItem>
                            <SelectItem value="DONE">معامله شده</SelectItem>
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
