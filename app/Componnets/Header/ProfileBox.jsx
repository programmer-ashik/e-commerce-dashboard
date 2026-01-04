"use client";
import { Icons } from "@/app/share/constant/Icons/Icons";
import {
  Avatar,
  Collapse,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { useState } from "react";
const ProfileBox = () => {
  const [profileOpen, setProfileOpen] = useState(false);
  const toggleProfile = () => setProfileOpen(!profileOpen);
  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  };
  return (
    <div className='relative'>
      <Avatar
        src={user.avatar}
        className='cursor-pointer hover:opacity-80 transition-opacity border-2 border-transparent hover:border-blue-500'
        onClick={toggleProfile}
        sx={{ width: 48, height: 48 }}
      />

      {/* Profile Collapse Menu */}
      <div className='absolute right-0 mt-2 w-64 z-50'>
        <Collapse in={profileOpen} timeout='auto'>
          <Paper
            elevation={4}
            className={`rounded-xl overflow-hidden bg-gray-800 dark:bg-background dark:text-primery text-white `}
          >
            {/* First Row: Profile Info */}
            <div className='flex items-center p-4 gap-3'>
              <Avatar src={user.avatar} sx={{ width: 40, height: 40 }} />
              <div className='flex flex-col overflow-hidden'>
                <span className='font-bold truncate text-sm'>{user.name}</span>
                <span className='text-xs opacity-60 truncate'>
                  {user.email}
                </span>
              </div>
            </div>

            <Divider className={"bg-gray-700 dark:bg-gray-400"} />

            {/* Second Row: Settings */}
            <List dense>
              <ListItem disablePadding>
                <ListItemButton onClick={() => setProfileOpen(false)}>
                  <ListItemIcon className={"text-primery dark:text-primery"}>
                    {Icons.userProfile}
                  </ListItemIcon>
                  <ListItemText primary='My Profile' />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton onClick={() => setProfileOpen(false)}>
                  <ListItemIcon className={"text-primery dark:text-primery"}>
                    {Icons.activity}
                  </ListItemIcon>
                  <ListItemText primary='Activity Log' />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton onClick={() => setProfileOpen(false)}>
                  <ListItemIcon className={"text-primery dark:text-primery"}>
                    {Icons.settings}
                  </ListItemIcon>
                  <ListItemText primary='Account Settings' />
                </ListItemButton>
              </ListItem>
            </List>

            <Divider className={"bg-gray-700"} />

            {/* Third Row: Sign Out */}
            <List dense>
              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => setProfileOpen(false)}
                  className='hover:bg-red-50 text-red-500'
                >
                  <ListItemIcon className='text-red-500 dark:text-red-400'>
                    {Icons.logOut}
                  </ListItemIcon>
                  <ListItemText primary='Sign Out' />
                </ListItemButton>
              </ListItem>
            </List>
          </Paper>
        </Collapse>
      </div>
    </div>
  );
};

export default ProfileBox;
