import { useState } from "react";

const { default: Image } = require("next/image");
const { FaHeartCircleExclamation } = require("react-icons/fa6");

export const ProductCard = ({ product, onQuickView }) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div className='group relative bg-background dark:bg-background box-shadow border border-gray-100 dark:border-gray-800 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl'>
      <div
        className='relative overflow-hidden cursor-pointer'
        onClick={() => onQuickView(product)}
      >
        <Image
          width={400}
          height={400}
          src={product.image}
          alt={product.name}
          className='w-full h-[350px] object-cover transition-transform duration-500 group-hover:scale-110'
        />
        <div className='absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center'>
          <span className='bg-white text-black font-black text-[10px] uppercase tracking-widest px-4 py-2 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform'>
            Quick View
          </span>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsWishlisted(!isWishlisted);
          }}
          className='absolute top-3 right-3 p-2 rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-sm transition-all hover:scale-110 active:scale-95 z-10 shadow-sm'
        >
          <FaHeartCircleExclamation
            size={18}
            className={
              isWishlisted
                ? "fill-red-500 text-red-500"
                : "text-gray-900 dark:text-white"
            }
          />
        </button>
      </div>

      <div className='p-4 space-y-2'>
        <p className='text-[10px] font-bold uppercase tracking-widest text-blue-600'>
          {product.category}
        </p>
        <h3 className='text-sm font-bold text-gray-900 dark:text-white truncate'>
          {product.name}
        </h3>
        <div className='flex items-center gap-2'>
          <span className='text-base font-black text-gray-900 dark:text-white'>
            ${product.price}
          </span>
          <span className='text-xs line-through opacity-40 text-gray-500'>
            ${product.prevPrice}
          </span>
        </div>
        <div className='flex gap-2 pt-2'>
          {product.colors.map((color, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedColor(color)}
              className={`w-4 h-4 rounded-full border-2 transition-all ${
                selectedColor === color
                  ? "border-blue-500 scale-125"
                  : "border-transparent"
              } ${color}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
