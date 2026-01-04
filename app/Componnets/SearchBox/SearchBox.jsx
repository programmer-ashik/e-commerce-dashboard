import React from "react";
import { IoSearch } from "react-icons/io5";

const SearchBox = ({ props }) => {
  return (
    <div className=' w-[400px] relative'>
      <input
        type='text'
        placeholder='Search...'
        className=' w-full py-2 px-4 dark:bg-background outline-none ring-0 rounded-md border border-gray-300 dark:border-background\20 focus:outline-none focus:ring-1 focus:ring-gray-100'
      />
      <IoSearch
        size={22}
        className=' absolute top-[10px] right-[10px] text-black dark:text-primery'
      />
    </div>
  );
};

export default SearchBox;
