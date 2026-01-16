import { FaCheck, FaTimes, FaBoxOpen } from "react-icons/fa";

export type ServiceStatus = "included" | "excluded" | "none";

interface Service {
    id: string;
    name: string;
    description?: string;
}

interface ServiceCardProps {
    service: Service;
    status: ServiceStatus;
    onToggle: (id: string, status: ServiceStatus) => void;
}

export default function ServiceCard({ service, status, onToggle }: ServiceCardProps) {
    return (
        <div
            className={`
                group relative bg-white px-3 py-2 rounded-xl border flex items-center justify-between gap-3
                ${status === "included" ? "border-green-500 bg-green-50/10 shadow-sm" : ""}
                ${status === "excluded" ? "border-red-500 bg-red-50/10 shadow-sm" : ""}
                ${status === "none" ? "border-gray-100" : ""}
            `}
        >
            <div className="flex items-center gap-2 min-w-0">
                <div className={`
                    shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs
                    ${status === "included" ? "bg-green-500 text-white" : ""}
                    ${status === "excluded" ? "bg-red-500 text-white" : ""}
                    ${status === "none" ? "bg-primary/5 text-primary" : ""}
                `}>
                    {status === "included" ? <FaCheck /> : status === "excluded" ? <FaTimes /> : <FaBoxOpen />}
                </div>

                <h3 className={`font-bold text-xs truncate ${status === "included" ? "text-green-700" : status === "excluded" ? "text-red-700" : "text-gray-700"
                    }`}>
                    {service.name}
                </h3>
            </div>

            <div className="flex gap-1">
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggle(service.id, "included");
                    }}
                    title="مشمول"
                    className={`
                        w-7 h-7 flex items-center justify-center rounded-lg
                        ${status === "included"
                            ? "bg-green-500 text-white shadow-sm"
                            : "bg-gray-50 text-gray-400 hover:bg-green-50 hover:text-green-600"}
                    `}
                >
                    <FaCheck size={10} />
                </button>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggle(service.id, "excluded");
                    }}
                    title="غير مشمول"
                    className={`
                        w-7 h-7 flex items-center justify-center rounded-lg
                        ${status === "excluded"
                            ? "bg-red-500 text-white shadow-sm"
                            : "bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-600"}
                    `}
                >
                    <FaTimes size={10} />
                </button>
            </div>

            {status !== "none" && (
                <div
                    className={`absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full flex items-center justify-center shadow-sm border-2 border-white text-[7px]
                        ${status === "included" ? "bg-green-500 text-white" : "bg-red-500 text-white"}
                    `}
                >
                    {status === "included" ? <FaCheck /> : <FaTimes />}
                </div>
            )}
        </div>
    );
}
