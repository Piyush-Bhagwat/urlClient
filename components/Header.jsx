import React from "react";
import Navbar from "./Navbar";

const Header = () => {
    return (
        <header className="flex justify-between items-center px-3 py-2 bg-neutral-800 text-white rounded-b-2xl shadow-sm">
            {/* <h3>Shorty</h3> */}

            <Navbar />
        </header>
    );
};

export default Header;
