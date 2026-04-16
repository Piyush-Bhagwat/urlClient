import { context } from "@/context/context";
import axios from "axios";
import React, { useContext, useState } from "react";

const ShortForm = () => {
    const { setTempDB, PORT } = useContext(context);
    //variables
    const [originalURL, setOriginalURL] = useState("");
    const [expTime, setExpTime] = useState(0);

    const handleSumit = async (e) => {
        e.preventDefault();

        const res = await axios.post(`${PORT}/api/url/shorten`, {
            originalURL,
            expTime: expTime * 60,
        });

        if (res.status === 201) {
            setTempDB((p) => [
                { shortID: res.data.data.shortID, originalURL },
                ...p,
            ]);
            console.log(res.data);
            setOriginalURL("");
            setExpTime(0);
        }
        console.log(res.status);
    };

    return (
        <form onSubmit={handleSumit} className="flex flex-col gap-3 p-3">
            <div className="flex gap-2 items-center">
                <label htmlFor="url">URL: </label>
                <input
                    type="text"
                    name="originalURL"
                    onChange={(e) => setOriginalURL(e.target.value)}
                    className="rounded-lg p-2 w-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-neutral-500"
                    id="url"
                    placeholder="Paste your link here"
                />
            </div>
            <div className="flex gap-2 items-center">
                <label htmlFor="expTime">Expiration (min): </label>
                <input
                    type="Number"
                    id="expTime"
                    onChange={(e) => setExpTime(e.target.value)}
                    className="rounded-lg p-2 w-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-neutral-500"
                    name="expTime"
                    placeholder="0 min"
                />
            </div>
            <button className="mt-3 shadow-md bg-neutral-800 text-white self-center px-4 py-2 rounded-lg transition-all hover:scale-105 active:scale-95">
                Shorten
            </button>
        </form>
    );
};

export default ShortForm;
