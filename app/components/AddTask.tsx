"use client";
import { useState } from "react";
import { AiOutlinePlus } from "react-icons/ai";
import Modal from "./Modal";
import { useRouter } from "next/navigation";
import { v4 as uuidv4 } from "uuid";
import { addTodo } from "@/api";

// react-hook-form
import { useForm } from "react-hook-form";

// shadcn-ui components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

interface FormValues {
  text: string;
  description?: string;
}

const AddTask = () => {
  const router = useRouter();
  const { register, handleSubmit, reset } = useForm<FormValues>();
  const [modalOpen, setModalOpen] = useState(false);

  // Handle form submission
  const onSubmit = async (data: FormValues) => {
    await addTodo({
      id: uuidv4(),
      text: data.text,
      description: data.description ?? "",
    });

    reset(); // Clear form
    setModalOpen(false); // Close modal
    router.refresh(); // Refresh UI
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
