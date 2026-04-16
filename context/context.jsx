"use client";
import axios from "axios";
import React, { createContext, useEffect, useState } from "react";
export const context = createContext(null);

const ContextProvider = (prop) => {
    const [tempDB, setTempDB] = useState([]);
    const PORT = "http://localhost:5000";

    //useEffects
    useEffect(() => {
        async function fetch() {
            const res = await axios.get(`${PORT}/api/url/recents`);
            if (res.data) {
                setTempDB(res.data.data.urls);
                console.log(res.data.data.urls);
            }
        }
        fetch();
    }, []);
    const val = { tempDB, setTempDB, PORT };
    return <context.Provider value={val}>{prop.children}</context.Provider>;
};

export default ContextProvider;
