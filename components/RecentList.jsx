import { context } from "@/context/context";
import React, { useContext } from "react";
import RecentItem from "./RecentItem";

const RecentList = () => {
    const { tempDB } = useContext(context);
    return (
        <div className="flex flex-col gap-4">
            {tempDB.length > 0 ? (
                tempDB?.map((item, index) => (
                    <RecentItem key={index}
                        shortID={item.shortID}
                        originalURL={item.originalURL}
                    />
                ))
            ) : (
                <p className="text-neutral-400 text-sm">No recent links</p>
            )}
        </div>
    );
};

export default RecentList;
