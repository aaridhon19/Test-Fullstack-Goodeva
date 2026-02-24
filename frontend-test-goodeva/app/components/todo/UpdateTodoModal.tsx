"use client";

import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

interface Props {
    todoId: string;
    currentStatus: string;
    onClose: () => void;
    onSuccess: () => void;
}

export default function UpdateTodoModal({
    todoId,
    currentStatus,
    onClose,
    onSuccess,
}: Props) {
    const [status, setStatus] = useState(currentStatus);
    const [problemDesc, setProblemDesc] = useState("");
    const [loading, setLoading] = useState(false);

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);

            await axios.patch(`${process.env.NEXT_PUBLIC_BASE_URL}api/todos/${todoId}`, {
                status,
                problem_desc: status === "PROBLEM" ? problemDesc : null,
            });
            Swal.fire({
                position: "center",
                icon: "success",
                title: "Todo updated successfully",
                showConfirmButton: false,
                timer: 1500
            });

            onSuccess();
            onClose();
        } catch (err: any) {
            console.log(err);
            Swal.fire({
                position: "center",
                icon: "error",
                title: `${err.response?.data?.message || "Error updating todo"}`,
                showConfirmButton: false,
                timer: 1500
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-white/40 flex justify-center items-center z-50">
            <div className="bg-slate-800 p-6 rounded-xl w-96 shadow-xl">
                <h2 className="text-lg font-bold mb-4">Update Todo</h2>

                <form onSubmit={handleUpdate} className="space-y-4">

                <select
                    className="select select-bordered w-full text-white"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="ON_GOING">ON_GOING</option>
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="PROBLEM">PROBLEM</option>
                </select>

                {status === "PROBLEM" && (
                    <textarea
                    className="textarea textarea-bordered w-full text-white"
                    placeholder="Describe the problem..."
                    value={problemDesc}
                    onChange={(e) => setProblemDesc(e.target.value)}
                    />
                )}

                <div className="flex justify-end gap-4">
                    <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                    >
                    {loading ? "Updating..." : "Update"}
                    </button>
                </div>
                </form>
            </div>
        </div>
    );
}