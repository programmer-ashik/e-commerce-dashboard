export const MOCK_PRODUCTS = Array.from({ length: 25 }, (_, index) => ({
  id: `PROD-${1000 + index}`,
  name: `Premium Wireless ${
    ["Headphones", "Mouse", "Keyboard", "Watch", "Camera"][index % 5]
  } Gen ${Math.floor(index / 5) + 1}`,
  image: `https://picsum.photos/seed/${index + 40}/40/40`,
  stock: Math.floor(Math.random() * 100),
  price: parseFloat((Math.random() * 500 + 50).toFixed(2)),
  rating: (Math.random() * 2 + 3).toFixed(1),
  status:
    index % 3 === 0
      ? "Out of Stock"
      : index % 4 === 0
      ? "Low Stock"
      : "In Stock",
  createdAt: "2023-10-12",
  updatedAt: "2023-11-05",
  addedBy: {
    name: ["Alex Johnson", "Sarah Smith", "Mike Ross"][index % 3],
    avatar: `https://i.pravatar.cc/150?u=${index}`,
  },
}));
export const imageUrls = [
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];
export const deliveryOptionsData = [
  {
    id: "standard",
    label: "Standard Delivery",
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
  },
];

export const similarProductsData = [
  {
    id: 1,
    name: "Classic Racing Tee",
    category: "Mens Fashion",
    price: 195,
    prevPrice: 295,
    offer: "34% OFF",
    description:
      "A high-performance racing tee designed for comfort and speed. Features breathable fabric and a sleek aerodynamic fit.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
    colors: ["bg-black", "bg-red-600", "bg-blue-600"],
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 2,
    name: "Urban Style Half Sleeve",
    category: "Streetwear",
    price: 245,
    prevPrice: 395,
    offer: "38% OFF",
    description:
      "Premium urban streetwear piece. This half-sleeve tee blends heavy cotton durability with a modern oversized silhouette.",
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800",
    colors: ["bg-gray-500", "bg-white", "bg-yellow-500"],
    rating: 4.5,
    reviews: 89,
  },
  {
    id: 3,
    name: "Minimalist Essential",
    category: "Basics",
    price: 150,
    prevPrice: 300,
    offer: "50% OFF",
    description:
      "The foundation of every wardrobe. Responsibly sourced organic cotton with a refined neck ribbing and perfect drape.",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800",
    colors: ["bg-green-700", "bg-blue-900"],
    rating: 4.9,
    reviews: 210,
  },
  {
    id: 4,
    name: "Premium Cotton Polo",
    category: "Casual",
    price: 295,
    prevPrice: 495,
    offer: "40% OFF",
    description:
      "Classic sophisticated style. Our premium polo features a mercerized cotton finish for a subtle sheen and lasting softness.",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800",
    colors: ["bg-red-500", "bg-navy-900", "bg-gray-200"],
    rating: 4.7,
    reviews: 56,
  },
];
