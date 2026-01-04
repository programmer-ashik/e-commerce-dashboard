import React from "react";
import { Button } from "@mui/material";
import Image from "next/image";
import heroImage from "../../../../public/hero/hero.png";
/**
 * DashboardHero Component
 * Combines the Beauty Poster aesthetic with a professional dashboard greeting.
 * Features: Circular typography, responsive layout, and premium inset shadows.
 */
const DashboardHero = ({
  userName = "Ashik",
  text = "MAKE YOUR BEAUTY SHINE • EST 2024 • ",
}) => {
  return (
    <div
      className='w-full min-h-[360px] flex flex-col md:flex-row justify-between items-center rounded-2xl p-8 md:p-12 my-6
      transition-all duration-700 ease-in-out
      bg-background dark:bg-background 
      border border-gray-100 dark:border-gray-800
      shadow-[inset_0px_2px_8px_rgba(0,0,0,0.3)] dark:shadow-[inset_0px_2px_20px_rgba(0,0,0,0.4)]'
    >
      {/* Left Content Section */}
      <div className='flex flex-col justify-center items-start text-start gap-4 z-10 max-w-xl'>
        <h1 className='text-left text-4xl md:text-5xl font-black tracking-tight text-primery dark:text-primery'>
          Good Morning, <br />
          <span className='text-blue-600 dark:text-blue-400'>{userName}</span>
        </h1>
        <p className='text-lg md:text-xl text-gray-500 dark:text-gray-400 font-medium leading-relaxed'>
          {`Here's what's happening on your store today. See your statistics at a glance.`}
        </p>
        <div className='mt-4'>
          <Button
            variant='contained'
            className='bg-blue-600 hover:bg-blue-700 normal-case px-8 py-3 rounded-xl shadow-lg shadow-blue-500/30'
            sx={{
              borderRadius: "12px",
              textTransform: "none",
              fontWeight: "bold",
              fontSize: "1rem",
            }}
          >
            Add Product
          </Button>
        </div>
      </div>

      {/* Right Section: Refined Beauty Poster */}
      <div className='relative flex justify-center items-center mt-12 md:mt-0'>
        <div className='relative w-[320px] h-[320px] flex items-center justify-center group'>
          {/* Animated Circular Text Path */}
          <div className='absolute inset-0 animate-[spin_15s_linear_infinite] group-hover:pause'>
            <svg viewBox='0 0 400 400' className='w-full h-full'>
              <defs>
                <path
                  id='textCircle'
                  d='M 200, 200 m -150, 0 a 150,150 0 1,1 300,0 a 150,150 0 1,1 -300,0'
                />
              </defs>
              <text className='fill-gray-300 dark:fill-gray-300 text-[16px] font-bold tracking-[0.3em] uppercase'>
                <textPath xlinkHref='#textCircle'>{text.repeat(3)}</textPath>
              </text>
            </svg>
          </div>

          {/* Hero Image Container */}
          <div className='relative w-[240px] h-[240px] rounded-full overflow-hidden border-[10px] border-white dark:border-gray-700 shadow-2xl transition-transform duration-500 group-hover:scale-105'>
            <Image
              src={heroImage}
              alt='Beauty Model'
              width={100}
              height={100}
              className='w-full h-full object-cover'
            />
            {/* Soft Overlay */}
            <div className='absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none' />
          </div>

          {/* Floating Badge */}
          <div className='absolute -bottom-2 -right-2 bg-white dark:bg-gray-800 px-5 py-2.5 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 transform rotate-12 group-hover:rotate-0 transition-transform duration-500'>
            <p className='text-[10px] font-black text-gray-900 dark:text-gray-100 tracking-[0.1em] uppercase'>
              Premium Quality
            </p>
          </div>
        </div>

        {/* Decorative background element */}
        <div className='absolute -z-10 w-64 h-64 bg-blue-500/5 blur-[80px] rounded-full'></div>
      </div>

      <style>{`
        .group-hover\\:pause:hover {
          animation-play-state: paused;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-\\[spin_15s_linear_infinite\\] {
          animation: spin 15s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default DashboardHero;
