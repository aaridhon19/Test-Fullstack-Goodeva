"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { Todo } from "./data/dataTodo";
import TodoTable from "./TodoTable";
import UpdateTodoModal from "./UpdateTodoModal";
import DetailTodoModal from "./DetailTodoModal";

export default function ListTodoPage() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [search, setSearch] = useState("");
    const [selected, setSelected] = useState<Todo | null>(null);
    const [loading, setLoading] = useState(false);
    const [detailId, setDetailId] = useState<string | null>(null);

    const getTodos = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}api/todos`, {
                params: {
                    search
                }
            });
            const data = response.data.payload || response.data.data || response.data;

            setTodos(data);
        } finally {
            setLoading(false);
        }
    };

    const getTodoById = async (id: string) => {
        try {
            setLoading(true);
            const response = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}api/todos/${id}`);
            const data = response.data.payload || response.data.data || response.data;

            return data;
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getTodos();
    }, [search]);
    
    return (
        <div className="bg-slate-800 p-6 rounded-xl shadow-lg mt-6">
            <input
                className="input input-bordered w-full mb-4 text-white"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {loading && <p>Loading...</p>}

            <TodoTable
                todos={todos}
                onEdit={(todo) => setSelected(todo)}
                onDetail={(todo) => setDetailId(todo.id)}
            />

            {selected && (
                <UpdateTodoModal
                    todoId={selected.id}
                    currentStatus={selected.status}
                    onClose={() => setSelected(null)}
                    onSuccess={getTodos}
                />
            )}

            {detailId && (
                <DetailTodoModal
                    todoId={detailId}
                    onClose={() => setDetailId(null)}
                />
            )}
        </div>
    );
}