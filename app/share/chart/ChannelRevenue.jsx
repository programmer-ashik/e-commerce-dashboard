"use client";
import React, { useState } from "react";
import {
  RadialBarChart,
  RadialBar,
  Legend,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { FaArrowDown91 } from "react-icons/fa6";

const viewsData = {
  weekly: [
    { name: "Instagram", uv: 45.12, fill: "#8884d8" },
    { name: "Facebook", uv: 20.45, fill: "#83a6ed" },
    { name: "Website", uv: 15.3, fill: "#8dd1e1" },
    { name: "Physical Shop", uv: 10.22, fill: "#82ca9d" },
    { name: "TikTok", uv: 5.63, fill: "#a4de6c" },
    { name: "WhatsApp", uv: 2.15, fill: "#d0ed57" },
    { name: "Other", uv: 1.13, fill: "#ffc658" },
  ],
  monthly: [
    { name: "Instagram", uv: 31.47, fill: "#8884d8" },
    { name: "Facebook", uv: 26.69, fill: "#83a6ed" },
    { name: "Website", uv: 20.69, fill: "#8dd1e1" },
    { name: "Physical Shop", uv: 15.22, fill: "#82ca9d" },
    { name: "TikTok", uv: 8.63, fill: "#a4de6c" },
    { name: "WhatsApp", uv: 5.63, fill: "#d0ed57" },
    { name: "Other", uv: 4.67, fill: "#ffc658" },
  ],
  "3monthly": [
    { name: "Instagram", uv: 28.1, fill: "#8884d8" },
    { name: "Facebook", uv: 22.4, fill: "#83a6ed" },
    { name: "Website", uv: 25.69, fill: "#8dd1e1" },
    { name: "Physical Shop", uv: 18.22, fill: "#82ca9d" },
    { name: "TikTok", uv: 12.63, fill: "#a4de6c" },
    { name: "WhatsApp", uv: 7.63, fill: "#d0ed57" },
    { name: "Other", uv: 5.33, fill: "#ffc658" },
  ],
};
// #endregion

const legendStyle = {
  top: "50%",
  right: "2%",
  transform: "translate(0, -50%)",
  lineHeight: "28px",
};

const ChannelRevenue = () => {
  const [currentView, setCurrentView] = useState("monthly");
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
    <div className='w-full h-full max-w-[850px] mx-auto p-6 bg-background dark:bg-background rounded-2xl shadow-[inset_0px_2px_8px_rgba(0,0,0,0.3)] border border-gray-100 dark:border-gray-700 transition-colors duration-500'>
      {/* Header with Dropdown */}
      <div className='flex justify-between items-center mb-8 px-2'>
        <div>
          <h3 className='text-lg font-bold text-gray-800 dark:text-white'>
            Channel Sales
          </h3>
          <p className='text-xs text-gray-500 dark:text-gray-400'>
            Sales distribution by source
          </p>
        </div>

        <div className='relative'>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className='flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-xl text-sm font-semibold text-gray-600 dark:text-gray-200 transition-all border border-gray-200 dark:border-gray-600'
          >
            {viewLabels[currentView]}
            <FaArrowDown91
              size={16}
              className={`transition-transform duration-300 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {dropdownOpen && (
            <div className='absolute right-0 mt-2 w-48 bg-white dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-xl shadow-xl z-50 overflow-hidden'>
              {Object.keys(viewLabels).map((key) => (
                <button
                  key={key}
                  onClick={() => handleViewChange(key)}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-blue-50 dark:hover:bg-blue-900/20 
                    ${
                      currentView === key
                        ? "text-blue-600 dark:text-blue-400 font-bold"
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
      <div style={{ width: "100%", aspectRatio: "1.618" }}>
        <ResponsiveContainer width='100%' height='100%'>
          <RadialBarChart
            cx='40%'
            cy='50%'
            innerRadius='15%'
            outerRadius='100%'
            barSize={12}
            data={viewsData[currentView]}
            startAngle={180}
            endAngle={-180}
          >
            <RadialBar
              minAngle={15}
              label={{
                position: "insideStart",
                fill: "#fff",
                fontSize: "9px",
                fontWeight: "bold",
              }}
              background={{ fill: "rgba(0,0,0,0.03)" }}
              clockWise
              dataKey='uv'
              cornerRadius={10}
              style={{ transition: "all 0.8s ease" }}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
                fontSize: "12px",
              }}
            />
            <Legend
              iconSize={10}
              layout='vertical'
              verticalAlign='middle'
              wrapperStyle={legendStyle}
              formatter={(value) => (
                <span className='text-gray-600 dark:text-gray-300 font-medium text-sm px-2'>
                  {value}
                </span>
              )}
            />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChannelRevenue;
