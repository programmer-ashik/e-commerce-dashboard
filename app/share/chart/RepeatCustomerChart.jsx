"use client";
import React, { useState, useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

/**
 * RepeatCustomerChart Component
 * Displays a comparison between New and Returning customers using an AreaChart with gradients.
 * Adheres to bg-background and text-primary themes.
 */
const RepeatCustomerChart = () => {
  const [selectedYear, setSelectedYear] = useState(2024);

  // Generate data based on the selected year with semi-randomized trends
  const data = useMemo(() => {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const baseValue = selectedYear === 2024 ? 2200 : 1600;

    return months.map((month, index) => ({
      name: month,
      // Create a slight upward trend for new customers
      newCustomers: Math.floor(Math.random() * 800) + baseValue + index * 50,
      // Create a stable but fluctuating base for old customers
      oldCustomers: Math.floor(Math.random() * 1200) + (baseValue - 400),
    }));
  }, [selectedYear]);

  return (
    <div className='w-full p-8 rounded-[2.5rem] bg-background dark:bg-background text-primary dark:text-primary border border-gray-100 dark:border-gray-800 shadow-sm transition-all duration-500'>
      {/* Header Section */}
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10'>
        <div>
          <h2 className='text-3xl font-black tracking-tight mb-1'>
            Customer Retention
          </h2>
          <div className='flex items-center gap-2'>
            <span className='w-2 h-2 rounded-full bg-indigo-500 animate-pulse'></span>
            <p className='text-sm font-medium opacity-60 uppercase tracking-widest'>
              New vs. Returning Analysis
            </p>
          </div>
        </div>

        <div className='relative group'>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className='appearance-none bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl px-6 py-3 font-bold text-sm outline-none cursor-pointer hover:border-indigo-500 transition-all shadow-inner'
          >
            <option value={2023}>Year 2023</option>
            <option value={2024}>Year 2024</option>
            <option value={2025}>Year 2025</option>
          </select>
          <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500'>
            <svg
              className='fill-current h-4 w-4'
              xmlns='http://www.w3.org/2000/svg'
              viewBox='0 0 20 20'
            >
              <path d='M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z' />
            </svg>
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div className='w-full h-[400px]'>
        <ResponsiveContainer width='100%' height='100%'>
          {/* Using AreaChart for better gradient support */}
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              {/* Gradient for Returning Customers (Indigo) */}
              <linearGradient id='colorOld' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='#6366f1' stopOpacity={0.3} />
                <stop offset='95%' stopColor='#6366f1' stopOpacity={0} />
              </linearGradient>
              {/* Gradient for New Customers (Emerald) */}
              <linearGradient id='colorNew' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='#10b981' stopOpacity={0.3} />
                <stop offset='95%' stopColor='#10b981' stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray='4 4'
              vertical={false}
              stroke='currentColor'
              opacity={0.05}
            />

            <XAxis
              dataKey='name'
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "currentColor",
                fontSize: 12,
                fontWeight: 600,
                opacity: 0.5,
              }}
              dy={15}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "currentColor", fontSize: 12, opacity: 0.5 }}
            />

            <Tooltip
              cursor={{
                stroke: "#6366f1",
                strokeWidth: 1,
                strokeDasharray: "5 5",
              }}
              contentStyle={{
                backgroundColor: "var(--background)",
                borderRadius: "20px",
                border: "1px solid rgba(136, 136, 136, 0.2)",
                boxShadow: "0 10px 30px -10px rgba(0,0,0,0.2)",
                padding: "15px",
                color: "inherit",
              }}
              itemStyle={{ fontWeight: 700 }}
            />

            <Legend
              verticalAlign='top'
              align='right'
              iconType='circle'
              wrapperStyle={{
                paddingBottom: "30px",
                fontWeight: 600,
                fontSize: "14px",
              }}
            />

            {/* Old Customers Area */}
            <Area
              type='monotone'
              dataKey='oldCustomers'
              name='Old Customers'
              stroke='#6366f1'
              strokeWidth={4}
              fillOpacity={1}
              fill='url(#colorOld)'
              activeDot={{ r: 8, strokeWidth: 0 }}
              animationDuration={2000}
            />

            {/* New Customers Area */}
            <Area
              type='monotone'
              dataKey='newCustomers'
              name='New Customers'
              stroke='#10b981'
              strokeWidth={4}
              fillOpacity={1}
              fill='url(#colorNew)'
              activeDot={{ r: 8, strokeWidth: 0 }}
              animationDuration={2000}
              animationBegin={300}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Simple Footer Stat Summary */}
      <div className='mt-6 flex gap-8 border-t border-gray-100 dark:border-gray-800 pt-6'>
        <div>
          <span className='text-xs font-bold opacity-40 uppercase'>
            Avg. Growth
          </span>
          <p className='text-xl font-black text-emerald-500'>+12.4%</p>
        </div>
        <div>
          <span className='text-xs font-bold opacity-40 uppercase'>
            Loyalty Index
          </span>
          <p className='text-xl font-black text-indigo-500'>High</p>
        </div>
      </div>
    </div>
  );
};

export default RepeatCustomerChart;
