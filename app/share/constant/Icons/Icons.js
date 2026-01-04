import WbSunnyIcon from "@mui/icons-material/WbSunny";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import SettingsIcon from "@mui/icons-material/Settings";
import RowingIcon from "@mui/icons-material/Rowing";
import LogoutIcon from "@mui/icons-material/Logout";
import { GoGift } from "react-icons/go";
import { FaMoneyBillTrendUp } from "react-icons/fa6";
import { CiBank } from "react-icons/ci";
import { HiChevronDoubleUp } from "react-icons/hi";
import { FaAnglesDown } from "react-icons/fa6";
import { FaUsers } from "react-icons/fa";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
export const Icons = {
  lightMode: <WbSunnyIcon size={20} />,
  darkMode: <DarkModeIcon size={20} />,
  notification: <NotificationsNoneIcon size={20} />,
  userProfile: <AccountCircleIcon size={20} />,
  settings: <SettingsIcon size={20} />,
  activity: <RowingIcon size={20} />,
  logOut: <LogoutIcon size={20} />,
  gift: <GoGift size={30} color='blue' />,
  sales: <FaMoneyBillTrendUp size={30} color='green' />,
  finance: <CiBank size={30} color='blue' />,
  upTrand: <HiChevronDoubleUp size={15} color='green' />,
  downTrand: <FaAnglesDown size={15} color='red' />,
  users: <FaUsers size={30} color='orange' />,
  orders: <ShoppingCartIcon />,
  wishList: <FavoriteBorderIcon />,
};
