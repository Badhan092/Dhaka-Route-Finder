import React from "react";
import Header from "./Header";
import Footer from "./Footer";

const MainLayout = ({children}) => (

    <div className="flex min-h-screen flex-col">
        <Header/>
        <main className="mx-auto w-full max-w-7xl flex-1 px-3 py-4 my-4 sm:p-6 sm:my-6">
            {children}
        </main>
        <Footer/>
    </div>
);


export default MainLayout;