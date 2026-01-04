"use client";
import React, { useState } from "react";
import { AreaChart, Area, Tooltip, ResponsiveContainer } from "recharts";

// Replacing external icon library with an inline SVG to resolve build errors
const ChevronDownIcon = ({ className }) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width='16'
    height='16'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='2'
    strokeLinecap='round'
    strokeLinejoin='round'
    className={className}
  >
    <path d='m6 9 6 6 6-6' />
  </svg>
);

// #region Mock Data for different views
const viewsData = {
  weekly: [
    { name: "Mon", uv: 4000 },
    { name: "Tue", uv: 3000 },
    { name: "Wed", uv: 2000 },
    { name: "Thu", uv: 2780 },
    { name: "Fri", uv: 1890 },
    { name: "Sat", uv: 2390 },
    { name: "Sun", uv: 3490 },
  ],
  monthly: [
    { name: "Week 1", uv: 12000 },
    { name: "Week 2", uv: 15000 },
    { name: "Week 3", uv: 9000 },
    { name: "Week 4", uv: 18000 },
  ],
  "3monthly": [
    { name: "Oct", uv: 45000 },
    { name: "Nov", uv: 52000 },
    { name: "Dec", uv: 48000 },
  ],
};
// #endregion

/**
 * SimpleAreaChart Component
 * A clean, high-performance area chart for profit sales analysis.
 */
const SimpleAreaChart = () => {
  const [currentView, setCurrentView] = useState("weekly");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const viewLabels = {
    weekly: "Weekly View",
    monthly: "Monthly View",
    "3monthly": "3 Months View",
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
    setDropdownOpen(false);
  };

  return (
    <div
      className='w-full max-w-[850px] mx-auto p-6 bg-background dark:bg-background rounded-2xl border
    shadow-[inset_0px_2px_8px_rgba(0,0,0,0.3)]
    border-gray-100 dark:border-gray-700 transition-all duration-500'
    >
      {/* CSS fix applied to ensure all children have border-style: none to override global CSS resets */}
      <style>
        {`
          .recharts-wrapper, .recharts-surface, .recharts-wrapper * {
            border-style: none !important;
            border-width: 0 !important;
            outline: none !important;
          }
        `}
      </style>

      {/* Header with Dropdown */}
      <div className='flex justify-between items-center mb-8 px-2'>
        <div>
          <h3 className='text-lg font-bold text-gray-800 dark:text-white'>
            Profit Sales
          </h3>
          <p className='text-xs text-gray-500 dark:text-gray-400'>
            Revenue performance by period
          </p>
        </div>

        <div className='relative'>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className='flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl text-sm font-semibold text-gray-600 dark:text-gray-200 transition-all border border-gray-200 dark:border-gray-700 outline-none focus:outline-none'
          >
            {viewLabels[currentView]}
            <ChevronDownIcon
              className={`transition-transform duration-300 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {dropdownOpen && (
            <div className='absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl shadow-xl z-50 overflow-hidden ring-1 ring-black ring-opacity-5'>
              {Object.keys(viewLabels).map((key) => (
                <button
                  key={key}
                  onClick={() => handleViewChange(key)}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-blue-50 dark:hover:bg-blue-900/20 outline-none focus:outline-none
                    ${
                      currentView === key
                        ? "text-blue-600 dark:text-blue-400 font-bold bg-blue-50/50 dark:bg-blue-900/10"
                        : "text-gray-600 dark:text-gray-300"
                    }`}
                >
                  {viewLabels[key]}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Chart Area */}
      <div className='w-full h-full' style={{ aspectRatio: "1.618" }}>
        <ResponsiveContainer width='100%' height='100%'>
          <AreaChart
            data={viewsData[currentView]}
            margin={{
              top: 10,
              right: 10,
              left: 0,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient id='colorUv' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='#3b82f6' stopOpacity={0.4} />
                <stop offset='95%' stopColor='#3b82f6' stopOpacity={0} />
              </linearGradient>
            </defs>

            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
                backgroundColor: "#fff",
                outline: "none",
              }}
              wrapperStyle={{ outline: "none", border: "none" }}
            />

            <Area
              type='monotone'
              dataKey='uv'
              stroke='#2563eb'
              fill='url(#colorUv)'
              strokeWidth={3}
              dot={{ r: 4, fill: "#2563eb", strokeWidth: 2, stroke: "#fff" }}
              activeDot={{ r: 6, strokeWidth: 0, outline: "none" }}
              animationDuration={800}
              style={{ border: "none", outline: "none" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SimpleAreaChart;
