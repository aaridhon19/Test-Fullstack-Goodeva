"use client";

import { Todo } from "./data/dataTodo";
import StatusBadge from "./StatusBadge";

interface Props {
  todos: Todo[];
  onEdit: (todo: Todo) => void;
  onDetail: (todo: Todo) => void;
}

export default function TodoTable({ todos, onEdit, onDetail }: Props) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700">
      <table className="table w-full text-white">
        <thead className="bg-slate-700">
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Status</th>
            <th className="text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {todos.map((todo, index) => (
            <tr key={todo.id} className="text-center hover:bg-slate-700">
              <td>{index + 1}</td>
              <td className="font-medium">{todo.title}</td>
              <td>
                <StatusBadge status={todo.status} />
                {todo.status === "PROBLEM" && (
                  <div className="text-sm text-red-400">
                    ( {todo.problem_desc} )
                  </div>
                )}
              </td>
              <td className="flex items-center justify-center gap-2">
                <button
                  className="btn btn-sm btn-warning"
                  onClick={() => onEdit(todo)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => onDetail(todo)}
                >
                  Detail
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}