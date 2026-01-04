"use client";
import * as React from "react";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

function handleClick(event) {
  event.preventDefault();
  console.info("You clicked a breadcrumb.");
}
const BreadcrumbsUi = () => {
  const breadcrumbs = [
    <Link
      underline='hover'
      key='1'
      color='inherit'
      href='/'
      onClick={handleClick}
      className=' !text-primery dark:!text-primery'
    >
      Dashboard
    </Link>,
    <Link
      underline='hover'
      key='2'
      color='inherit'
      href='/material-ui/getting-started/installation/'
      onClick={handleClick}
      className=' !text-primery dark:!text-primery'
    >
      Products
    </Link>,
    <Typography key='3' className=' !text-primery dark:!text-primery'>
      Products Details
    </Typography>,
  ];
  return (
    <Stack
      spacing={2}
      className=' !bg-background dark:!bg-background box-shadow p-4 rounded-md'
    >
      <Breadcrumbs
        separator={
          <NavigateNextIcon
            fontSize='small'
            className=' !text-primery dark:!text-primery'
          />
        }
        aria-label='breadcrumb'
      >
        {breadcrumbs}
      </Breadcrumbs>
    </Stack>
  );
};

export default BreadcrumbsUi;
