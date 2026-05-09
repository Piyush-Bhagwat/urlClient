"use client";
import Header from "@/components/Header";
import ShortForm from "@/components/ShortForm";
import ContextProvider from "@/context/context";
import RecentList from "@/components/RecentList";
import Navbar from "@/components/Navbar";

export default function Home() {
    return (
        <ContextProvider>
            <div className="container bg-neutral-950 max-w-screen-xl mx-auto">
                <Navbar />

                <main className="flex flex-col items-center gap-4">
                    <div className="h-[55vh] flex flex-col items-center justify-center">
                        <div className="bg-neutral-500 text-neutral-900 max-w-xl p-4 rounded-xl  shadow-md">
                            <h2 className="mb-5">Shorten your links</h2>
                            <ShortForm />
                        </div>
                    </div>

                    <div className="w-full max-w-xl p-4  rounded-lg">
                        <h2 className="mb-3 text-neutral-100">Recents:</h2>

                        <RecentList />
                    </div>
                </main>
            </div>
        </ContextProvider>
    );
}
