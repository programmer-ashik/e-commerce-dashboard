"use client";
import React, { useContext } from "react";
import Sidebar from "../Navbar";
import Header from "../Header/Header";
import { ThemeContext } from "@/app/context/ThemeProvider";

const ProviderWrapper = ({ children }) => {
  const { menuOpen } = useContext(ThemeContext);

  return (
    // 1. h-screen on the wrapper prevents the whole page from scrolling
    <div className='main flex h-screen overflow-hidden bg-[#F9F8F6] dark:bg-background transition-colors duration-700'>
      {/* 2. Sidebar: sticky top-0 and h-screen keeps it locked to the viewport */}
      <div
        className={` ${
          menuOpen ? "w-[10%]" : "w-[15%] sm:w-[20%]"
        } sticky top-0 h-screen z-[998] transition-all duration-500 ease-in-out bg-transparent `}
      >
        <Sidebar />
      </div>

      {/* 3. Content Area: flex-1 and overflow-y-auto allows ONLY this part to scroll */}
      <div
        className={`flex-1 flex flex-col transition-all duration-500 ease-in-out overflow-hidden`}
      >
        <div className='sticky top-0 z-[999] shrink-0'>
          <Header />
        </div>

        <div className='flex-1 overflow-y-auto p-6'>{children}</div>
      </div>
    </div>
  );
};

export default ProviderWrapper;
