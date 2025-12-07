"use client";

import { useTodos } from "@/useTodos";
import Task from "./Task";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const TodoList = () => {
  const { todosQuery } = useTodos();

  if (todosQuery.isLoading) return <p>Loading...</p>;
  if (todosQuery.isError) return <p>Error loading tasks</p>;

  return (
    <div className="w-full overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-3/4">Tasks</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {todosQuery.data.map((task) => (
            <Task key={task.id} task={task} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default TodoList;
