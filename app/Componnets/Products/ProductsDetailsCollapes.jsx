"use client";

import React, { useState } from "react";
import { Collapse } from "react-collapse";

// ✅ Material UI Icons
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import StraightenIcon from "@mui/icons-material/Straighten";
import ReviewsIcon from "@mui/icons-material/Reviews";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

const sectionsData = [
  {
    id: "description",
    title: "Product Description",
    icon: <InfoOutlinedIcon fontSize='small' />,
    content: (
      <div className='space-y-3 text-sm text-primery dark:text-primery opacity-90'>
        <p>
          This premium-quality hoodie is designed for everyday comfort with a
          clean, modern fit. Soft fabric, breathable feel, and durable
          stitching.
        </p>
        <p>
          Perfect for casual wear, travel, and winter layering. Unisex design
          with a relaxed cut.
        </p>

        <div className='flex items-center gap-2 text-xs mt-2'>
          <CheckCircleOutlineIcon sx={{ fontSize: 16 }} />
          <span>Soft-touch cotton blend</span>
        </div>
        <div className='flex items-center gap-2 text-xs'>
          <CheckCircleOutlineIcon sx={{ fontSize: 16 }} />
          <span>Machine washable</span>
        </div>
      </div>
    ),
  },
  {
    id: "materials",
    title: "Materials & Care",
    icon: <CheckCircleOutlineIcon fontSize='small' />,
    content: (
      <div className='space-y-2 text-sm text-primery dark:text-primery opacity-90'>
        <ul className='list-disc pl-5 space-y-1'>
          <li>80% Cotton, 20% Polyester</li>
          <li>Wash cold, tumble dry low</li>
          <li>Do not bleach</li>
          <li>Iron on low heat</li>
        </ul>
      </div>
    ),
  },
  {
    id: "size",
    title: "Size Guide",
    icon: <StraightenIcon fontSize='small' />,
    content: (
      <div className='text-sm text-primery dark:text-primery opacity-90'>
        <div className='grid grid-cols-2 gap-2 text-xs sm:text-sm mt-2'>
          <div className='p-3 rounded-lg border border-gray-200 dark:border-gray-800'>
            <p className='font-bold'>S</p>
            <p>Chest: 38"</p>
          </div>
          <div className='p-3 rounded-lg border border-gray-200 dark:border-gray-800'>
            <p className='font-bold'>M</p>
            <p>Chest: 40"</p>
          </div>
          <div className='p-3 rounded-lg border border-gray-200 dark:border-gray-800'>
            <p className='font-bold'>L</p>
            <p>Chest: 42"</p>
          </div>
          <div className='p-3 rounded-lg border border-gray-200 dark:border-gray-800'>
            <p className='font-bold'>XL</p>
            <p>Chest: 44"</p>
          </div>
        </div>

        <p className='text-xs opacity-70 mt-3'>
          Tip: If you want an oversized fit, choose one size bigger.
        </p>
      </div>
    ),
  },
  {
    id: "shipping",
    title: "Shipping & Delivery",
    icon: <LocalShippingIcon fontSize='small' />,
    content: (
      <div className='space-y-2 text-sm text-primery dark:text-primery opacity-90'>
        <ul className='list-disc pl-5 space-y-1'>
          <li>Standard Delivery: 5-7 business days</li>
          <li>Express Delivery: 2-3 business days</li>
          <li>Free Shipping on orders over $100</li>
        </ul>
      </div>
    ),
  },
  {
    id: "reviews",
    title: "Customer Reviews",
    icon: <ReviewsIcon fontSize='small' />,
    content: (
      <div className='space-y-3 text-sm text-primery dark:text-primery opacity-90'>
        <div className='p-3 rounded-lg border border-gray-200 dark:border-gray-800'>
          <p className='font-bold'>⭐️⭐️⭐️⭐️⭐️ Great quality!</p>
          <p className='text-xs opacity-70 mt-1'>
            Comfortable, fits perfectly, and looks premium. Will buy again.
          </p>
        </div>
        <div className='p-3 rounded-lg border border-gray-200 dark:border-gray-800'>
          <p className='font-bold'>⭐️⭐️⭐️⭐️ Nice hoodie</p>
          <p className='text-xs opacity-70 mt-1'>
            Fabric is soft and warm. Delivery was fast.
          </p>
        </div>
      </div>
    ),
  },
];

function Section({ title, icon, isOpen, onToggle, children }) {
  return (
    <div className='border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden bg-background dark:bg-background'>
      {/* Header */}
      <button
        onClick={onToggle}
        className='w-full flex items-center justify-between p-4 text-left hover:opacity-80 transition-opacity'
      >
        <div className='flex items-center gap-2'>
          <span className='text-blue-600 dark:text-blue-400'>{icon}</span>
          <h4 className='font-bold text-primery dark:text-primery'>{title}</h4>
        </div>

        <span
          className={`transition-transform duration-300 text-primery dark:text-primery opacity-70 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        >
          <ExpandMoreIcon />
        </span>
      </button>

      {/* Body (react-collapse) */}
      <Collapse isOpened={isOpen}>
        <div className='p-4 pt-0 border-t border-gray-100 dark:border-gray-800'>
          {children}
        </div>
      </Collapse>
    </div>
  );
}

export const ProductDetails = () => {
  const [openSection, setOpenSection] = useState("description"); // default open

  return (
    <div className='w-full max-w-2xl mt-6 space-y-3'>
      <h3 className='text-lg font-black text-primery dark:text-primery'>
        Product Details
      </h3>

      {sectionsData.map((sec) => (
        <Section
          key={sec.id}
          title={sec.title}
          icon={sec.icon}
          isOpen={openSection === sec.id}
          onToggle={() => setOpenSection(openSection === sec.id ? "" : sec.id)}
        >
          {sec.content}
        </Section>
      ))}
    </div>
  );
}
