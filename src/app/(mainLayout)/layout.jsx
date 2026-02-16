import React from "react";
import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";

const MainLayout = ({ children }) => {
  return (
    <div className="bg-base-200 m-0 p-0 min-h-screen">
      {/* Fixed background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-visible bg-background-dark max-w-7xl mx-auto">
        <div className="absolute -top-20 -right-20 h-44 w-44 sm:h-64 sm:w-64 lg:h-72 lg:w-72 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 h-44 w-44 sm:h-64 sm:w-64 lg:h-72 lg:w-72 rounded-full bg-primary/15 blur-3xl" />
      </div>

      {/* Scrollable content */}
      <main className="relative z-10">
        <Navbar></Navbar>
        {children}
        <Footer></Footer>
      </main>
    </div>
  );
};

export default MainLayout;

