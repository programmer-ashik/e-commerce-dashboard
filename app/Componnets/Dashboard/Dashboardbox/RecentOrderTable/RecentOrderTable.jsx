import { Box } from "@mui/material";
import React, { useMemo } from "react";
import OrdersTable from "./OrderTable";
import { generateMockOrders } from "@/app/mockData/data";

const RecentOrderTable = () => {
  const mockOrders = useMemo(() => generateMockOrders(20), []);
  return (
    <div className='w-full bg-background dark:bg-background rounded-[2.5rem] border border-gray-100 dark:border-gray-800 p-8 shadow-sm transition-all duration-700 my-4'>
      <OrdersTable initialData={mockOrders} />
    </div>
  );
};

export default RecentOrderTable;
