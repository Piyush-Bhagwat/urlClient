import { context } from "@/context/context";
import React, { useContext, useState } from "react";
import { FiCopy } from "react-icons/fi";

const RecentItem = ({ shortID, originalURL }) => {
    const [copied, setCopied] = useState(false);
    const { PORT } = useContext(context);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(`${PORT}/${shortID}`);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000); // Reset after 2 sec
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };
    return (
        <div className="flex justify-between gap-1 p-3 bg-neutral-700 rounded-md shadow-sm items-center">
            <p className=" text-neutral-900 bg-neutral-200 p-2 rounded-md">
                ID: {shortID}
            </p>

            <p className="text-blue-100 font-medium break-all">{originalURL}</p>

            <button
                disabled={copied}
                onClick={handleCopy}
                className={`${
                    copied
                        ? "bg-neutral-500 cursor-not-allowed"
                        : "bg-neutral-800 active:scale-95 hover:scale-105 cursor-pointer"
                } text-white transition-all duration-100 ease-linear p-2 rounded-md shadow-sm  `}
            >
                <FiCopy />
            </button>
        </div>
    );
};

export default RecentItem;
