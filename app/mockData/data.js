import { GridViewTwoTone } from "@mui/icons-material";
import ProductionQuantityLimitsIcon from "@mui/icons-material/ProductionQuantityLimits";
import CategoryIcon from "@mui/icons-material/Category";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import DriveFileMoveIcon from "@mui/icons-material/DriveFileMove";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import GroupAddIcon from "@mui/icons-material/GroupAdd";
export const sidebarMenu = [
  {
    title: "Dashboard",
    link: "/",
    icon: <GridViewTwoTone size={12} />,
  },
  {
    title: "Products",
    icon: <ProductionQuantityLimitsIcon size={12} />,
    link: "/products",
    items: [
      { title: "Products List", link: "/products" },
      { title: "Add Products", link: "/products/addProduct" },
      { title: "Product Details", link: "/products/view" },
    ],
  },
  {
    title: "Categories",
    icon: <CategoryIcon size={12} />,
    items: [
      { title: "Category List", link: "/categories/categorylist" },
      { title: "Add Category", link: "/categories/addcategory" },
      { title: "Edit Category", link: "/categories/editcategory" },
    ],
  },
  {
    title: "Orders",
    link: "/orders",
    icon: <AddShoppingCartIcon size={12} />,
  },
  {
    title: "Customers",
    link: "/customers",
    icon: <ManageAccountsIcon size={12} />,
  },
  {
    title: "Support",
    link: "/support",
    icon: <SupportAgentIcon size={12} />,
  },
  {
    title: "File Management",
    link: "/file-management",
    icon: <DriveFileMoveIcon size={20} />,
  },
  {
    title: "Calendar",
    link: "/calendar",
    icon: <CalendarMonthIcon size={20} />,
  },
  {
    title: "Team Members",
    link: "/team-members",
    icon: <GroupAddIcon size={20} />,
  },
];
export const generateMockOrders = (count) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `ORD-${1000 + i}`,
    user: {
      name: `User ${i + 1}`,
      avatar: `https://i.pravatar.cc/150?u=${i}`,
      email: `user${i}@example.com`,
    },
    products: [
      {
        name: `Product ${i}A`,
        image: `https://picsum.photos/seed/${i}a/50/50`,
        category: "Electronics",
        subCategory: "Smartphones",
        price: 999,
        stock: 45,
        rating: 4.5,
        comments: 12,
        offer: 10,
        useToken: i % 3 === 0,
      },
      {
        name: `Product ${i}B`,
        image: `https://picsum.photos/seed/${i}b/50/50`,
        category: "Accessories",
        subCategory: "Cases",
        price: 25,
        stock: 120,
        rating: 4.0,
        comments: 5,
        offer: 0,
        useToken: false,
      },
    ],
    sales: Math.floor(Math.random() * 50) + 1,
    status:
      i % 4 === 0
        ? "Pending"
        : i % 3 === 0
        ? "Shipped"
        : i % 2 === 0
        ? "Cancelled"
        : "Delivered",
    createdAt: new Date().toLocaleDateString(),
    updatedAt: new Date().toLocaleDateString(),
  }));
};
