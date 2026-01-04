"use client";
import DeliveryOptions from "@/app/Componnets/DeleveryOptions/DeleveryOptions";
import { ProductCard } from "@/app/Componnets/Products/ProductsCard";
import { ProductDetails } from "@/app/Componnets/Products/ProductsDetailsCollapes";
import { imageUrls, similarProductsData } from "@/app/mockData/productsData";
import BreadcrumbsUi from "@/app/share/Breadcrumbs/Breadcrumbs";
import { Icons } from "@/app/share/constant/Icons/Icons";
import ProductModal from "@/app/share/Modal/ProductModal";
import { Divider } from "@mui/material";
import Image from "next/image";
import { useState } from "react";

const ProductsDetails = () => {
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenQuickView = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };
  return (
    <div>
      <BreadcrumbsUi />
      <div className='grid grid-cols-2 gap-12 py-8'>
        {/* images */}
        <div className='p-4'>
          {/* images */}
          <div className='grid grid-cols-2 gap-4'>
            {imageUrls.map((url, index) => (
              <div key={index} className='relative w-full aspect-square'>
                <Image
                  src={url}
                  alt={`Product Image ${index + 1}`}
                  fill
                  className='rounded-md object-cover'
                  sizes='(max-width: 568px) 34vw, 17vw'
                />
              </div>
            ))}
          </div>
        </div>
        {/* details */}
        <div className='right-sedctions box-shadow p-6 rounded-md'>
          <div className='flex flex-col'>
            <h1 className='text-3xl font-extrabold mb-4'>T-Shirt</h1>
            <p className=' font-bold text-secoundary'>Black Race half slive</p>
          </div>
          <Divider aria-hidden='true' className=' p-2 my-5' />
          <div className='my-4'>
            <div className='flex gap-2 items-center'>
              <p className=' font-bold text-3xl'>$295.00</p>
              <p className=' font-thin line-through text-secoundary'>$395.00</p>
              <p className=' font-bold text-red-500'>
                (7.81% <span>OFF</span>)
              </p>
            </div>
            <p className=' text-green-500 font-semibold mt-2'>
              {" "}
              Inclusive of all taxes
            </p>
          </div>
          {/* products  size */}
          <div className='my-4'>
            <div className='flex justify-between'>
              <p>Select Size</p>
              <p className=' underline text-sm cursor-pointer'>Size Guide</p>
            </div>
            <div className='flex gap-3 mt-3'>
              {["S", "M", "L", "XL"].map((size) => (
                <div
                  onClick={() => setSelectedSize(size)}
                  key={size}
                  className={`border border-secoundary rounded-md px-4 py-2 cursor-pointer hover:border-primery ${
                    selectedSize === size ? "border-primery" : ""
                  }`}
                >
                  {size}
                </div>
              ))}
            </div>
          </div>
          {/* products  color */}
          <div className='my-4'>
            <div className='flex justify-between'>
              <p>Select Color</p>
            </div>
            <div className='flex gap-3 mt-3'>
              {[
                "bg-red-500",
                "bg-blue-500",
                "bg-green-500",
                "bg-yellow-500",
              ].map((color) => (
                <div
                  key={color}
                  className={`${color} rounded-full w-8 h-8 border-2 border-gray-300 cursor-pointer hover:border-primery`}
                >
                  {/* {color} */}
                </div>
              ))}
            </div>
            {/* add to cart */}
            <div className='mt-6 space-y-3'>
              <button className=' w-full btn-primary px-6 py-3 rounded-md hover:bg-primery-dark transition duration-300 text-xl flex items-center justify-center gap-3'>
                <p className=' text-3xl font-bold'>{Icons.orders}</p> Add to
                Cart
              </button>
              <button className=' w-full btn-secondary px-6 py-3 rounded-md hover:bg-primery-dark transition duration-300 text-xl flex items-center justify-center gap-3'>
                <p className=' text-3xl font-bold'>{Icons.wishList}</p> Wishlist
              </button>
            </div>
            {/* Delivery Options */}
            <DeliveryOptions />
          </div>
          <ProductDetails />
        </div>
      </div>
      <section className='py-20'>
        <div className='flex items-center justify-between mb-10'>
          <h2 className='text-2xl font-black uppercase tracking-tight'>
            You Might Also Like
          </h2>
          <button className='text-xs font-bold text-blue-600 uppercase tracking-widest hover:underline'>
            View All
          </button>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          {similarProductsData.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={handleOpenQuickView}
            />
          ))}
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default ProductsDetails;
