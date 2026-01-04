"use client";

import React, { useMemo, useState } from "react";

// ✅ Material UI Icons
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

const deliveryOptionsData = [
  {
    id: "standard",
    label: "Standard Delivery (Normal)",
    time: "5-7 business days",
    price: 5,
    tag: "Most common",
  },
  {
    id: "express",
    label: "Express Delivery",
    time: "2-3 business days",
    price: 15,
    tag: "Fastest",
  },
  {
    id: "free",
    label: "Free Shipping",
    time: "5-7 business days",
    price: 0,
    tag: "Orders over $100",
    note: "Available only if order total is over $100",
  },
];

export default function DeliveryOptions() {
  const [isExpanded, setIsExpanded] = useState(false);

  // Coupon states
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponMsg, setCouponMsg] = useState("");

  // Delivery select
  const [selectedDelivery, setSelectedDelivery] = useState("standard");

  const selectedDeliveryInfo = useMemo(() => {
    return deliveryOptionsData.find((d) => d.id === selectedDelivery);
  }, [selectedDelivery]);

  const handleApplyCoupon = () => {
    if (!coupon.trim()) {
      setCouponApplied(false);
      setCouponMsg("Please enter a coupon code.");
      return;
    }

    if (coupon.toUpperCase() === "SAVE10") {
      setCouponApplied(true);
      setCouponMsg("Coupon applied! You saved 10% 🎉");
    } else {
      setCouponApplied(false);
      setCouponMsg("Invalid coupon code. Try SAVE10");
    }
  };

  return (
    <div className='mt-6 w-full max-w-2xl'>
      <div className='border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden bg-background dark:bg-background shadow-sm'>
        {/* Header */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className='w-full flex items-center justify-between p-4 hover:opacity-80 transition-all duration-300 text-left bg-background dark:bg-background'
        >
          <div className='flex items-center gap-3'>
            <div className='p-2 bg-blue-100/20 dark:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400'>
              <LocalShippingIcon fontSize='small' />
            </div>

            <div>
              <h3 className='font-bold text-primery dark:text-primery'>
                Delivery Options
              </h3>
              <p className='text-xs opacity-60 text-primery dark:text-primery'>
                Select method & apply coupons
              </p>
            </div>
          </div>

          <div className='flex items-center gap-3'>
            <span className='hidden sm:inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-gray-200 dark:border-gray-700 text-primery dark:text-primery'>
              {selectedDeliveryInfo?.label}
            </span>

            {/* ✅ Smooth rotate arrow (Material Icon) */}
            <span
              className={`transition-transform duration-300 opacity-60 text-primery dark:text-primery ${
                isExpanded ? "rotate-180" : "rotate-0"
              }`}
            >
              <ExpandMoreIcon />
            </span>
          </div>
        </button>

        {/* ✅ Smooth Content */}
        <div
          className={`grid transition-all duration-400 ease-in-out overflow-hidden border-t border-gray-100 dark:border-gray-800 bg-background dark:bg-background
          ${
            isExpanded
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }
          `}
        >
          <div
            className={`min-h-0 transition-all duration-400 ease-in-out
            ${isExpanded ? "translate-y-0" : "-translate-y-2"}
            `}
          >
            <div className='p-5 space-y-6'>
              {/* Coupon Section */}
              <div className='space-y-3'>
                <label className='text-xs font-bold uppercase tracking-widest opacity-60 text-primery dark:text-primery flex items-center gap-2'>
                  <ConfirmationNumberIcon sx={{ fontSize: 16 }} /> Apply Coupon
                </label>

                <div className='flex flex-col sm:flex-row gap-2'>
                  <input
                    type='text'
                    placeholder='Enter code (e.g. SAVE10)'
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    className='flex-1 bg-transparent border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 text-primery dark:text-primery placeholder:opacity-40'
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className='bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-lg text-sm transition-colors active:scale-95'
                  >
                    Apply
                  </button>
                </div>

                {couponMsg && (
                  <div
                    className={`flex items-center gap-2 p-3 rounded-lg text-xs font-medium border ${
                      couponApplied
                        ? "bg-green-50/10 border-green-500/30 text-green-600 dark:text-green-400"
                        : "bg-amber-50/10 border-amber-500/30 text-amber-600 dark:text-amber-400"
                    }`}
                  >
                    {couponApplied ? (
                      <CheckCircleOutlineIcon sx={{ fontSize: 16 }} />
                    ) : (
                      <ErrorOutlineIcon sx={{ fontSize: 16 }} />
                    )}
                    {couponMsg}
                  </div>
                )}
              </div>

              {/* Delivery Select */}
              <div className='space-y-3'>
                <label className='text-xs font-bold uppercase tracking-widest opacity-60 text-primery dark:text-primery'>
                  Shipping Method
                </label>

                <div className='relative'>
                  <select
                    value={selectedDelivery}
                    onChange={(e) => setSelectedDelivery(e.target.value)}
                    className='w-full appearance-none bg-transparent border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-sm font-medium text-primery dark:text-primery focus:outline-none focus:ring-2 focus:ring-blue-500/40 cursor-pointer'
                  >
                    {deliveryOptionsData.map((option) => (
                      <option
                        key={option.id}
                        value={option.id}
                        className='bg-background dark:bg-gray-900'
                      >
                        {option.label} —{" "}
                        {option.price === 0 ? "Free" : `$${option.price}`}
                      </option>
                    ))}
                  </select>

                  <div className='absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-primery dark:text-primery opacity-40'>
                    <ExpandMoreIcon fontSize='small' />
                  </div>
                </div>
              </div>

              {/* Summary */}
              <div className='bg-background dark:bg-background rounded-xl p-4 border border-gray-200 dark:border-gray-800 space-y-3 shadow-[inset_0px_2px_4px_rgba(0,0,0,0.05)]'>
                <div className='flex justify-between items-start'>
                  <div>
                    <h4 className='font-bold text-primery dark:text-primery'>
                      {selectedDeliveryInfo?.label}
                    </h4>
                    <p className='text-xs opacity-60 text-primery dark:text-primery mt-1'>
                      Est. Delivery:{" "}
                      <span className='font-medium opacity-100'>
                        {selectedDeliveryInfo?.time}
                      </span>
                    </p>
                  </div>

                  <span className='text-lg font-black text-blue-600 dark:text-blue-400'>
                    {selectedDeliveryInfo?.price === 0
                      ? "FREE"
                      : `$${selectedDeliveryInfo?.price}`}
                  </span>
                </div>

                <div className='flex flex-wrap gap-2'>
                  {selectedDeliveryInfo?.tag && (
                    <span className='px-2.5 py-1 rounded-md bg-blue-100/20 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 text-[10px] font-black uppercase tracking-wider'>
                      {selectedDeliveryInfo.tag}
                    </span>
                  )}
                </div>

                {selectedDeliveryInfo?.note && (
                  <div className='flex gap-2 p-3 bg-blue-50/5 dark:bg-blue-900/5 rounded-lg border border-blue-500/20 text-[11px] text-primery dark:text-primery opacity-80'>
                    <InfoOutlinedIcon sx={{ fontSize: 16 }} />
                    <p>{selectedDeliveryInfo.note}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* End Smooth Content */}
      </div>
    </div>
  );
}
