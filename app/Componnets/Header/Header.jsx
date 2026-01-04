"use client";
import { Button } from "@mui/material";
import React, { useContext } from "react";
import { IoMenuSharp } from "react-icons/io5";
import { MdMenuOpen } from "react-icons/md";
import SearchBox from "../SearchBox/SearchBox";
import { Icons } from "@/app/share/constant/Icons/Icons";
import { useState } from "react";
import ProfileBox from "./ProfileBox";
import { ThemeContext } from "@/app/context/ThemeProvider";
import Cookies from "js-cookie";
const Header = () => {
  const { theme, setTheme, menuOpen, setMenuOpen } = useContext(ThemeContext);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
      Cookies.set("theme", "dark");
      setIsDarkMode(true);
    } else {
      setTheme("light");
      Cookies.set("theme", "light");
      setIsDarkMode(false);
    }
  };
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  const rippleColor = isDarkMode ? "#fbbf24" : "#6366f1";
  return (
    <header
      className={` ${
        menuOpen ? "w-[100%]" : "w-[100%]"
      }  shadow-[0px_0px_4px_5px_rgba(0,0,0,0.3)] stick top-0 z-40 bg-[#F9F8F6] dark:bg-background
      transition-all duration-500 ease-in-out flex justify-between px-4 py-3 `}
    >
      <div className='flex items-center gap-3'>
        {menuOpen ? (
          <Button
            variant='text'
            sx={{
              minWidth: "auto",
              padding: "12px",
              borderRadius: "9999px", // Makes it circular
              color: isDarkMode ? "#fbbf24" : "#4f46e5",
              // CUSTOM RIPPLE COLOR LOGIC:
              "& .MuiTouchRipple-root .MuiTouchRipple-child": {
                backgroundColor: `${rippleColor} !important`,
              },
            }}
            className='hover:bg-opacity-10'
            onClick={toggleMenu}
          >
            <MdMenuOpen size={35} className='text-primery cursor-pointer' />
          </Button>
        ) : (
          <Button
            variant='text'
            sx={{
              minWidth: "auto",
              padding: "12px",
              borderRadius: "9999px", // Makes it circular
              color: isDarkMode ? "#fbbf24" : "#4f46e5",
              // CUSTOM RIPPLE COLOR LOGIC:
              "& .MuiTouchRipple-root .MuiTouchRipple-child": {
                backgroundColor: `${rippleColor} !important`,
              },
            }}
            className='hover:bg-opacity-10'
            onClick={toggleMenu}
          >
            <IoMenuSharp size={35} className='text-primery cursor-pointer' />
          </Button>
        )}

        <SearchBox />
      </div>
      <div className='flex items-center justify-end gap-3'>
        <Button
          onClick={toggleTheme}
          variant='text'
          // sx prop is the most powerful way to change the ripple color
          sx={{
            minWidth: "auto",
            padding: "12px",
            borderRadius: "9999px", // Makes it circular
            color: isDarkMode ? "#fbbf24" : "#4f46e5",
            // CUSTOM RIPPLE COLOR LOGIC:
            "& .MuiTouchRipple-root .MuiTouchRipple-child": {
              backgroundColor: `${rippleColor} !important`,
            },
          }}
          className='hover:bg-opacity-10'
        >
          {isDarkMode ? <p>{Icons.darkMode}</p> : <p>{Icons.lightMode}</p>}
        </Button>

        <Button
          variant='text'
          sx={{
            minWidth: "auto",
            padding: "12px",
            borderRadius: "9999px", // Makes it circular
            // CUSTOM RIPPLE COLOR LOGIC:
            "& .MuiTouchRipple-root .MuiTouchRipple-child": {
              backgroundColor: `${rippleColor} !important`,
            },
          }}
        >
          {Icons.notification}
        </Button>
        <div className='avatarBox'>
          <ProfileBox />
        </div>
      </div>
    </header>
  );
};

export default Header;
