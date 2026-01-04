const { X, Star, ShoppingCart, Share } = require("@mui/icons-material");
const { Modal, Box, IconButton } = require("@mui/material");
const { default: Image } = require("next/image");
const { CiHeart } = require("react-icons/ci");
const { FaTruck } = require("react-icons/fa6");
const { GoShieldCheck } = require("react-icons/go");

const ProductModal = ({ product, open, onClose }) => {
  if (!product) return null;

  return (
    <Modal open={open} onClose={onClose} aria-labelledby='product-modal-title'>
      <Box className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] max-w-4xl bg-white dark:bg-[#111827] rounded-2xl shadow-2xl overflow-hidden outline-none flex flex-col md:flex-row max-h-[90vh]'>
        {/* Close Button */}
        <div className='absolute top-4 right-4 z-20'>
          <IconButton
            onClick={onClose}
            className='bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10'
          >
            <X size={20} className='text-gray-900 dark:text-white' />
          </IconButton>
        </div>

        {/* Left: Image */}
        <div className='w-full md:w-1/2 bg-gray-100 dark:bg-gray-800'>
          <Image
            width={500}
            height={500}
            src={product.image}
            alt={product.name}
            className='w-full h-full object-cover'
          />
        </div>

        {/* Right: Content */}
        <div className='w-full md:w-1/2 p-6 md:p-8 overflow-y-auto'>
          <p className='text-xs font-bold text-blue-600 uppercase tracking-widest mb-2'>
            {product.category}
          </p>
          <h2
            id='product-modal-title'
            className='text-2xl font-black text-gray-900 dark:text-white mb-4 leading-tight'
          >
            {product.name}
          </h2>

          <div className='flex items-center gap-4 mb-6'>
            <div className='flex items-center gap-1 text-yellow-500'>
              <Star size={16} fill='currentColor' />
              <span className='font-bold text-sm'>{product.rating}</span>
            </div>
            <span className='text-xs text-gray-400 font-medium'>
              ({product.reviews} Customer Reviews)
            </span>
          </div>

          <div className='flex items-end gap-3 mb-6'>
            <span className='text-3xl font-black text-gray-900 dark:text-white'>
              ${product.price}
            </span>
            <span className='text-lg line-through text-gray-400'>
              ${product.prevPrice}
            </span>
            <span className='text-sm font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded'>
              -{product.offer}
            </span>
          </div>

          <p className='text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-8'>
            {product.description}
          </p>

          <div className='space-y-4 pt-4 border-t border-gray-100 dark:border-gray-800'>
            <button className='w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98]'>
              <ShoppingCart size={20} /> Add to Shopping Bag
            </button>
            <div className='flex gap-2'>
              <button className='flex-1 border border-gray-200 dark:border-gray-700 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors'>
                <CiHeart size={18} /> Wishlist
              </button>
              <button className='p-3 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors'>
                <Share size={18} />
              </button>
            </div>
          </div>

          <div className='mt-6 flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest'>
            <div className='flex items-center gap-1'>
              <GoShieldCheck size={14} className='text-green-500' /> Secure
              Payment
            </div>
            <div className='flex items-center gap-1'>
              <FaTruck size={14} className='text-blue-500' /> Fast Delivery
            </div>
          </div>
        </div>
      </Box>
    </Modal>
  );
};
export default ProductModal;
