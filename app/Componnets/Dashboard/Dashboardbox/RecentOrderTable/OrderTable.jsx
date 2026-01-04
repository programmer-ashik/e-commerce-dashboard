"use client";
import React, { useState, useMemo, useContext, createContext } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  Avatar,
  Chip,
  TextField,
  InputAdornment,
  TablePagination,
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  Divider,
  Grid,
  Stack,
} from "@mui/material";
import {
  Search,
  Visibility,
  Edit,
  Delete,
  FilterList,
  LocalOffer,
  Star,
  Close,
  ShoppingCart,
  Person,
} from "@mui/icons-material";
import SearchBox from "@/app/Componnets/SearchBox/SearchBox";
import ViewProductsModal from "@/app/share/Modal/ViewProductsModal";
import EditProductsModal from "@/app/share/Modal/EditProductsModal";
import DeleteProductsModal from "@/app/share/Modal/DeleteProductsModal";

const OrdersTable = ({ initialData }) => {
  const [data, setData] = useState(initialData);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchQuery, setSearchQuery] = useState("");

  // Modal & Toast States
  const [viewItem, setViewItem] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // Handlers
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleDelete = (id) => {
    setData(data.filter((item) => item.id !== id));
    setSnackbar({
      open: true,
      message: `Order ${id} deleted successfully!`,
      severity: "error",
    });
  };

  const handleUpdate = () => {
    setData(data.map((item) => (item.id === editItem.id ? editItem : item)));
    setEditItem(null);
    setSnackbar({
      open: true,
      message: `Order updated successfully!`,
      severity: "success",
    });
  };

  const calculateTotal = (products) => {
    return products
      .reduce((acc, p) => {
        let finalPrice = p.price;
        if (p.offer > 0) finalPrice -= (p.price * p.offer) / 100;
        if (p.useToken) finalPrice -= 5;
        return acc + finalPrice;
      }, 0)
      .toFixed(2);
  };

  const filteredRows = useMemo(() => {
    return data.filter(
      (row) =>
        row.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        row.user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [data, searchQuery]);

  const displayedRows = useMemo(() => {
    return filteredRows.slice(
      page * rowsPerPage,
      page * rowsPerPage + rowsPerPage
    );
  }, [filteredRows, page, rowsPerPage]);

  return (
    <Box sx={{ width: "100%", mb: 4 }} className='!w-full'>
      {/* Header Controls */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
          gap: 2,
        }}
      >
        <Typography variant='h6' sx={{ fontWeight: 800 }}>
          Recent Orders Management
        </Typography>
        <SearchBox />
      </Box>

      {/* Table */}
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: 4,
          overflow: "hidden",
          border: "1px solid",
          borderColor: "divider",
        }}
        className=' !bg-background dark:!bg-background text-primery dark:!text-primery'
      >
        <Table sx={{ minWidth: 1000 }}>
          <TableHead className=' !bg-background dark:!bg-background !text-primery dark:!text-primery'>
            <TableRow>
              <TableCell
                sx={{ fontWeight: 700 }}
                className='!text-primery dark:!text-primery'
              >
                Order ID
              </TableCell>
              <TableCell
                sx={{ fontWeight: 700 }}
                className='!text-primery dark:!text-primery'
              >
                User
              </TableCell>
              <TableCell
                sx={{ fontWeight: 700 }}
                className='!text-primery dark:!text-primery'
              >
                Product Details
              </TableCell>
              <TableCell
                sx={{ fontWeight: 700 }}
                className='!text-primery dark:!text-primery'
              >
                Category
              </TableCell>
              <TableCell
                sx={{ fontWeight: 700 }}
                className='!text-primery dark:!text-primery'
              >
                Pricing
              </TableCell>
              <TableCell
                sx={{ fontWeight: 700 }}
                className='!text-primery dark:!text-primery'
              >
                Total
              </TableCell>
              {/* status */}
              <TableCell
                sx={{ fontWeight: 700 }}
                className='!text-primery dark:!text-primery'
              >
                Status
              </TableCell>
              <TableCell
                align='right'
                sx={{ fontWeight: 700 }}
                className='!text-primery dark:!text-primery'
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {displayedRows.map((row) => (
              <TableRow
                key={row.id}
                hover
                className=' hover:!bg-hover dark:hover:!bg-hover transation-colors duration-500 case-in-out cursor-pointer'
              >
                <TableCell>
                  <Typography
                    variant='body2'
                    fontWeight={700}
                    className=' !text-primery dark:!text-primery'
                  >
                    {row.id}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Stack direction='row' spacing={1.5} alignItems='center'>
                    <Avatar
                      src={row.user.avatar}
                      sx={{ width: 32, height: 32 }}
                    />
                    <Typography
                      variant='body2'
                      fontWeight={600}
                      className=' !text-primery dark:!text-primery'
                    >
                      {row.user.name}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell>
                  <Avatar
                    src={row.products[0].image}
                    variant='rounded'
                    sx={{ width: 32, height: 32, mb: 0.5 }}
                  />
                  <Typography
                    variant='caption'
                    display='block'
                    fontWeight={600}
                    className=' !text-primery dark:!text-primery'
                  >
                    {row.products[0].name}
                  </Typography>
                  <Typography
                    variant='caption'
                    color='text.secondary'
                    className=' !text-primery dark:!text-primery'
                  >
                    {row.products.length} Items Total
                  </Typography>
                </TableCell>
                {/* Category */}
                <TableCell>
                  <Typography
                    variant='body2'
                    fontWeight={600}
                    className=' !text-primery dark:!text-primery'
                  >
                    {row.products[0].category}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography
                    variant='caption'
                    display='block'
                    className=' !text-primery dark:!text-primery'
                  >
                    Base: ${row.products[0].price}
                  </Typography>
                  {row.products[0].offer > 0 && (
                    <Chip
                      label={`${row.products[0].offer}% Off`}
                      size='small'
                      color='error'
                      sx={{ height: 16, fontSize: 10 }}
                    />
                  )}
                </TableCell>

                <TableCell>
                  <Typography
                    variant='body2'
                    fontWeight={800}
                    className=' !text-primery dark:!text-primery'
                  >
                    ${calculateTotal(row.products)}
                  </Typography>
                </TableCell>
                {/* status */}
                <TableCell>
                  <Typography
                    variant='caption'
                    display='block'
                    className={` ${
                      row.status === "Pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : row.status === "Shipped"
                        ? "bg-blue-100 text-blue-800"
                        : row.status === "Cancelled"
                        ? "bg-red-100 text-red-800"
                        : "bg-green-100 text-green-800"
                    }  px-2 py-1 rounded-full w-max`}
                  >
                    {row.status}
                  </Typography>
                </TableCell>
                <TableCell align='right'>
                  <Stack direction='row' justifyContent='flex-end' spacing={1}>
                    <IconButton
                      size='small'
                      onClick={() => setViewItem(row)}
                      color='primary'
                    >
                      <Visibility fontSize='small' />
                    </IconButton>
                    <IconButton
                      size='small'
                      onClick={() => setEditItem({ ...row })}
                      color='info'
                    >
                      <Edit fontSize='small' />
                    </IconButton>
                    <IconButton
                      size='small'
                      onClick={() => handleDelete(row.id)}
                      color='error'
                    >
                      <Delete fontSize='small' />
                    </IconButton>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 20]}
          component='div'
          count={filteredRows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          className='  !text-primery dark:!text-primery'
        />
      </TableContainer>

      {/* --- MODALS & NOTIFICATIONS --- */}

      {/* View Modal */}

      <ViewProductsModal
        calculateTotal={calculateTotal}
        viewItem={viewItem}
        setViewItem={setViewItem}
      />
      {/* Edit Modal */}
      <EditProductsModal
        editItem={editItem}
        setEditItem={setEditItem}
        handleUpdate={handleUpdate}
      />

      {/* Snackbar/Toast */}
      <DeleteProductsModal snackbar={snackbar} setSnackbar={setSnackbar} />
    </Box>
  );
};
export default OrdersTable;
