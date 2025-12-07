"use client";

import { useState } from "react";
import { AiOutlinePlus } from "react-icons/ai";
import Modal from "./Modal";
import { v4 as uuidv4 } from "uuid";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

import { useTodos } from "@/useTodos"; // ← 新增（React Query hook）

interface FormValues {
  text: string;
  description?: string;
}

const AddTask = () => {
  const { register, handleSubmit, reset } = useForm<FormValues>();
  const [modalOpen, setModalOpen] = useState(false);

  // React Query Add Mutation
  const { addTodoMutation } = useTodos();  // ← 新增

  // Handle form submission
  const onSubmit = (data: FormValues) => {
    addTodoMutation.mutate(
      {
        id: uuidv4(),
        text: data.text,
        description: data.description ?? "",
      },
      {
        onSuccess: () => {
          reset();
          setModalOpen(false);
        },
      }
    );
  };

  return (
    <div>
      {/* Add Button */}
      <Button
        onClick={() => setModalOpen(true)}
        className="w-full flex items-center justify-center gap-2"
      >
        Add new task <AiOutlinePlus size={18} />
      </Button>

      {/* Modal */}
      <Modal modalOpen={modalOpen} setModalOpen={setModalOpen}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <DialogHeader>
            <DialogTitle>Add new task</DialogTitle>
          </DialogHeader>

          {/* Title input */}
          <Input
            placeholder="Task title..."
            {...register("text", { required: true })}
          />

          {/* Description input */}
          <Textarea
            placeholder="Task description (optional)"
            {...register("description")}
          />

          <DialogFooter>
            <Button type="submit">Submit</Button>
          </DialogFooter>
        </form>
      </Modal>
    </div>
  );
};

export default AddTask;
