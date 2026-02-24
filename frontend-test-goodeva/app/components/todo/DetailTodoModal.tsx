"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import StatusBadge from "./StatusBadge";
import { Todo } from "./data/dataTodo";

interface Props {
    todoId: string;
    onClose: () => void;
}

export default function DetailTodoModal({ todoId, onClose }: Props) {
    const [todo, setTodo] = useState<Todo | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const getTodoById = async () => {
        try {
            const response = await axios.get(
            `${process.env.NEXT_PUBLIC_BASE_URL}api/todos/${todoId}`
            );

            const data = response.data.payload || response.data.data || response.data;
            setTodo(data);
        } catch (error) {
            console.error("Failed to fetch todo:", error);
        } finally {
            setLoading(false);
        }
        };

        getTodoById();
    }, [todoId]);
    
    return (
        <div className="fixed inset-0 bg-white/40 bg-opacity-60 flex items-center justify-center z-50">
        <div className="bg-slate-800 text-white p-6 rounded-xl w-[400px] shadow-xl relative">
            <h2 className="text-xl font-bold mb-4">Detail Todo </h2>

            {loading ? (
            <p>Loading...</p>
            ) : (
            <>
                <p><b>Title:</b> {todo?.title}</p>
                <p className="mt-2">
                <b>Status:</b> <StatusBadge status={todo?.status} />
                </p>

                {todo?.status === "PROBLEM" && (
                <p className="mt-2 text-red-400">
                    <b>Problem Description:</b> {todo?.problem_desc}
                </p>
                )}

                {todo?.ai_recommendation && (
                <p className="mt-2 text-green-400">
                    <b>AI Recommendation:</b> {todo.ai_recommendation}
                </p>
                )}

                <p className="mt-2 text-sm text-gray-400">
                    Dibuat: {todo?.created_at ? new Date(todo.created_at).toLocaleString() : "N/A"}
                </p>

                {todo?.updated_at && (
                <p className="mt-1 text-sm text-gray-400">
                    Diubah: {new Date(todo.updated_at).toLocaleString()}
                </p>
                )}
            </>
            )}

            <button
            className="btn btn-sm btn-error mt-4 w-full"
            onClick={onClose}
            >
            Close
            </button>
        </div>
        </div>
    );
}