"use client";
import React, { useState, useMemo } from "react";
import {
  ComposedChart,
  Area,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from "recharts";
// --- Icons ---
const ChevronDownIcon = ({ className }) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width='18'
    height='18'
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

const DownloadIcon = () => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width='18'
    height='18'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='2'
    strokeLinecap='round'
    strokeLinejoin='round'
  >
    <path d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' />
    <polyline points='7 10 12 15 17 10' />
    <line x1='12' x2='12' y1='15' y2='3' />
  </svg>
);

const CalendarIcon = () => (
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
    className='mr-2'
  >
    <rect width='18' height='18' x='3' y='4' rx='2' ry='2' />
    <line x1='16' x2='16' y1='2' y2='6' />
    <line x1='8' x2='8' y1='2' y2='6' />
    <line x1='3' x2='21' y1='10' y2='10' />
  </svg>
);

const SalesReportChart = () => {
  const [selectedYear, setSelectedYear] = useState(2024);
  const [viewType, setViewType] = useState("yearly");
  const [activeMenu, setActiveMenu] = useState(null);

  const chartData = useMemo(() => {
    const months = [
      "JAN",
      "FEB",
      "MAR",
      "APR",
      "MAY",
      "JUN",
      "JUL",
      "AUG",
      "SEP",
      "OCT",
      "NOV",
      "DEC",
    ];
    const seed = selectedYear;
    const data = months.map((m, i) => ({
      name: m,
      revenue: Math.floor(Math.random() * 5000) + 2000 + (seed % 100) * i,
      expense: Math.floor(Math.random() * 3000) + 1000,
    }));
    return viewType === "3monthly" ? data.slice(9) : data;
  }, [selectedYear, viewType]);

  const stats = useMemo(() => {
    const rev = chartData.reduce((acc, curr) => acc + curr.revenue, 0);
    const exp = chartData.reduce((acc, curr) => acc + curr.expense, 0);
    return { rev, exp, profit: rev - exp };
  }, [chartData]);

  const exportAsPNG = () => {
    alert(`Exporting ${selectedYear} ${viewType} report as PNG...`);
    setActiveMenu(null);
  };

  return (
    <div className='w-full bg-background dark:bg-background rounded-[2.5rem] border border-gray-100 dark:border-gray-800 p-8 shadow-sm transition-all duration-700'>
      <div className='flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10'>
        <div>
          <h2 className='text-3xl font-black text-gray-900 dark:text-white tracking-tight'>
            Sales Analytics
          </h2>
          <p className='text-gray-400 font-medium'>
            Detailed revenue and expense breakdown for {selectedYear}
          </p>
        </div>

        <div className='flex flex-wrap items-center gap-3'>
          {/* Year Picker */}
          <div className='relative'>
            <button
              onClick={() =>
                setActiveMenu(activeMenu === "year" ? null : "year")
              }
              className='flex items-center gap-2 px-5 py-2.5 bg-gray-50 dark:bg-gray-800 dark:text-white rounded-2xl border border-gray-100 dark:border-gray-700 font-bold text-sm shadow-sm'
            >
              <CalendarIcon /> {selectedYear}{" "}
              <ChevronDownIcon
                className={activeMenu === "year" ? "rotate-180" : ""}
              />
            </button>
            {activeMenu === "year" && (
              <div className='absolute top-full mt-2 w-full bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-2xl shadow-2xl z-50 overflow-hidden'>
                {[2023, 2024, 2025].map((y) => (
                  <button
                    key={y}
                    onClick={() => {
                      setSelectedYear(y);
                      setActiveMenu(null);
                    }}
                    className='w-full text-left px-5 py-3 text-sm hover:bg-blue-50 dark:hover:bg-blue-900/20 dark:text-white'
                  >
                    {y}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Range Picker */}
          <div className='relative'>
            <button
              onClick={() =>
                setActiveMenu(activeMenu === "range" ? null : "range")
              }
              className='flex items-center gap-2 px-5 py-2.5 bg-gray-50 dark:bg-gray-800 dark:text-white rounded-2xl border border-gray-100 dark:border-gray-700 font-bold text-sm shadow-sm'
            >
              {viewType === "yearly" ? "Yearly View" : "Last 3 Months"}{" "}
              <ChevronDownIcon
                className={activeMenu === "range" ? "rotate-180" : ""}
              />
            </button>
            {activeMenu === "range" && (
              <div className='absolute top-full mt-2 w-52 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-2xl shadow-2xl z-50 overflow-hidden'>
                <button
                  onClick={() => {
                    setViewType("yearly");
                    setActiveMenu(null);
                  }}
                  className='w-full text-left px-5 py-3 text-sm hover:bg-blue-50 dark:hover:bg-blue-900/20 dark:text-white'
                >
                  Full Year Report
                </button>
                <button
                  onClick={() => {
                    setViewType("3monthly");
                    setActiveMenu(null);
                  }}
                  className='w-full text-left px-5 py-3 text-sm hover:bg-blue-50 dark:hover:bg-blue-900/20 dark:text-white'
                >
                  Last 3 Months (Q4)
                </button>
              </div>
            )}
          </div>

          {/* Export / Preview */}
          <div className='relative'>
            <button
              onClick={() =>
                setActiveMenu(activeMenu === "export" ? null : "export")
              }
              className='p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl shadow-lg shadow-blue-500/30 transition-all active:scale-95'
            >
              <DownloadIcon />
            </button>
            {activeMenu === "export" && (
              <div className='absolute right-0 top-full mt-2 w-56 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-2xl shadow-2xl z-50 overflow-hidden p-2'>
                <button
                  onClick={exportAsPNG}
                  className='w-full text-left px-4 py-3 text-sm rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white flex items-center gap-2'
                >
                  <span>Generate PNG Report</span>
                </button>
                <button
                  onClick={() => {
                    alert(JSON.stringify(stats));
                    setActiveMenu(null);
                  }}
                  className='w-full text-left px-4 py-3 text-sm rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white flex items-center gap-2'
                >
                  <span>Preview Raw Data</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-10'>
        {[
          { label: "Total Revenue", val: stats.rev, color: "text-indigo-600" },
          { label: "Total Expense", val: stats.exp, color: "text-sky-500" },
          { label: "Net Profit", val: stats.profit, color: "text-emerald-500" },
        ].map((s) => (
          <div
            key={s.label}
            className='p-6 rounded-[1.5rem] bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700'
          >
            <p className='text-xs font-bold text-gray-400 uppercase mb-1'>
              {s.label}
            </p>
            <p className={`text-2xl font-black ${s.color}`}>
              <span>{"$"}</span>
              {s.val.toString()}
            </p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className='w-full h-[400px]'>
        <ResponsiveContainer width='100%' height='100%'>
          <ComposedChart
            data={chartData}
            margin={{ top: 0, right: 0, bottom: 0, left: -20 }}
          >
            <defs>
              <linearGradient id='colorRev' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='#6366f1' stopOpacity={0.2} />
                <stop offset='95%' stopColor='#6366f1' stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              vertical={false}
              stroke='#888'
              strokeDasharray='3 3'
              opacity={0.1}
            />
            <XAxis
              dataKey='name'
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9ca3af", fontSize: 12, fontWeight: 600 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9ca3af", fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: "rgba(99, 102, 241, 0.05)" }}
              contentStyle={{
                borderRadius: "20px",
                border: "none",
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                padding: "20px",
              }}
            />
            <Legend
              verticalAlign='top'
              align='right'
              height={50}
              iconType='circle'
            />
            <Area
              type='monotone'
              dataKey='revenue'
              fill='url(#colorRev)'
              stroke='#6366f1'
              strokeWidth={4}
              animationDuration={1500}
            />
            <Bar
              dataKey='expense'
              fill='#38bdf8'
              radius={[6, 6, 0, 0]}
              barSize={20}
              animationDuration={1000}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
export default SalesReportChart;
