"use client";

interface Props {
    status?: string;
}

export default function StatusBadge({ status }: Props) {
    const getColor = () => {
        switch (status) {
            case "COMPLETED":
                return "badge-success";
            case "PROBLEM":
                return "badge-error";
            default:
                return "badge-warning";
        }
    };

    return (
        <span className={`badge ${getColor()} text-white`}>
            {status}
        </span>
    );
}