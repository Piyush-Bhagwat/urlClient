import Link from "next/link";
import React from "react";

const Navbar = () => {
    return (
        <nav className="flex gap-3">
            <Link className="nav-link" href="/">
                Home
            </Link>
            <Link href="#" className="nav-link">
                History
            </Link>
            <Link href="#" className="nav-link">
                Profile
            </Link>
            <Link href="#" className="nav-link">
                Logout
            </Link>
        </nav>
    );
};

export default Navbar;
