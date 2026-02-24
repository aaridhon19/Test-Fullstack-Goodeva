"use client";

import axios from "axios";
import { useState } from "react";
import Swal from "sweetalert2";

export default function CreateTodo() {
    const [title, setTitle] = useState("");
    
    const addTodo = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            console.log(title);
            await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}api/todos`, {
                title
            });
            Swal.fire({
                position: "center",
                icon: "success",
                title: "Todo created successfully",
                showConfirmButton: false,
                timer: 1500
            });
            window.location.reload();
        } catch (error : any) {
            console.log(error);
            Swal.fire({
                position: "center",
                icon: "error",
                title: `${error.response?.data?.message || "Error creating todo"}`,
                showConfirmButton: false,
                timer: 1500
            });
        }
    };

    return (
        <div className="w-full bg-slate-800 p-4 rounded-xl shadow-lg mt-6 text-white">
            <form onSubmit={addTodo} className="flex flex-col gap-4 shadow-md p-4 rounded-lg bg-base-200">
                <label className="input input-bordered flex items-center gap-2">
                <input
                    type="text"
                    className="input input-primary w-full"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Title"
                />
                </label>
                <button type="submit" className="btn btn-active btn-primary">
                Add Todo
                </button>
                <div />
            </form>
        </div>
    );
}