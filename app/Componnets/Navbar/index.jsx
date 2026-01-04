"use client";
import React, { useContext, useState } from "react";

import Link from "next/link";
import { Collapse } from "react-collapse"; // Ensure this matches your installed package
import { IoIosArrowDown } from "react-icons/io";
import { sidebarMenu } from "@/app/mockData/data";
import { ThemeContext } from "@/app/context/ThemeProvider";

const Sidebar = () => {
  const [toggleIndex, setToggleIndex] = useState(null);
  const { menuOpen } = useContext(ThemeContext);

  const handleToggle = (index) => {
    // If clicking the same index, close it. Otherwise, open the new one.
    setToggleIndex(toggleIndex === index ? null : index);
  };

  return (
    <aside
      className={`${
        menuOpen ? "w-[10%]" : "w-[15%] sm:w-[20%]"
      } shadow-[0px_0px_4px_3px_rgba(0,0,0,0.3)]
      transition-all duration-500 ease-in-out h-full overflow-y-auto overflow-x-hidden fixed top-0 left-0 p-3`}
    >
      <Link href='/'>
        <div className=' h-[70px] flex justify-center items-start mb-6 mt-2'>
          <h1 className=' text-center text-3xl font-bold text-gray-900 dark:text-orange-700'>
            Ashik
            <span className=' text-4xl text-red-500'>.</span>
            <span className=' dark:text-green-700 text-orange-700 ml-2'>
              Shop
            </span>
          </h1>
        </div>
        {/* <Image
          src='/logo.png'
          alt='Logo'
          width={130}
          height={43}
          className='m-4 mb-8 border-2'
        /> */}
      </Link>

      <div className='sidebarmenu flex flex-col gap-2 p-3'>
        {sidebarMenu?.map((menuItem, index) => (
          <div key={index} className='menuItem flex flex-col'>
            {/* Main Menu Item */}
            <Link key={index} href={menuItem.link || "#"}>
              <div
                className='hover:bg-hover dark:hover:bg-hover transition-colors duration-500 px-3 relative py-2.5 rounded-xl cursor-pointer flex items-center'
                onClick={() => handleToggle(index)}
              >
                <span className='text-xl text-secoundary dark:text-secoundary mr-4 flex-shrink-0'>
                  {menuItem.icon}
                </span>

                {!menuOpen && (
                  <>
                    <p className='font-bold text-primery dark:text-primery transition-all duration-500 ease-in-out truncate'>
                      {menuItem.title}
                    </p>

                    {menuItem.items && menuItem.items.length > 0 && (
                      <span
                        className={`ml-auto transition-transform duration-300 text-gray-400 ${
                          toggleIndex === index ? "rotate-180" : ""
                        }`}
                      >
                        <IoIosArrowDown />
                      </span>
                    )}
                  </>
                )}
              </div>
            </Link>
            {/* Submenu Items */}
            {!menuOpen && menuItem.items && menuItem.items.length > 0 && (
              <Collapse isOpened={toggleIndex === index}>
                <div className='ml-9 mt-1 flex flex-col gap-1 border-l-2 border-gray-100 dark:border-gray-800 pl-4 py-1'>
                  {menuItem.items.map((item, itemIndex) => (
                    <Link
                      key={itemIndex}
                      href={item.link || "#"}
                      className='text-left py-2 px-3 text-sm font-medium text-primery dark:text-primery hover:bg-hover dark:hover:bg-hover rounded-lg transition-all duration-300'
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </Collapse>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
