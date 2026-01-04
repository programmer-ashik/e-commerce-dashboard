import React from "react";
import { BarChart, Bar, Cell, ResponsiveContainer } from "recharts";

/**
 * BoxBarChart Component (Internal for Preview)
 * Renders a bar chart with dynamic high/low coloring.
 */
const BoxBarChart = ({ isDarkMode }) => {
  const data = [
    { name: "A", uv: 4000 },
    { name: "B", uv: 3000 },
    { name: "C", uv: 2000 },
    { name: "D", uv: 2780 },
    { name: "E", uv: 1890 },
  ];

  const values = data.map((d) => d.uv);
  const maxVal = Math.max(...values);
  const minVal = Math.min(...values);

  return (
    <div style={{ width: "70%", height: "100%" }}>
      <ResponsiveContainer width='100%' height='100%'>
        <BarChart data={data} barCategoryGap='2%'>
          <Bar dataKey='uv' radius={[2, 2, 0, 0]} barSize={10}>
            {data.map((entry, index) => {
              let color = "#8884d8";
              if (entry.uv === maxVal) color = "#10b981";
              if (entry.uv === minVal) color = "#ef4444";
              return <Cell key={`cell-${index}`} fill={color} />;
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
export default BoxBarChart;
