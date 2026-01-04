"use client";
import React, { useState, useMemo } from "react";
import {
  Box,
  Breadcrumbs,
  Button,
  Container,
  Grid,
  IconButton,
  Link,
  LinearProgress,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Chip,
  Avatar,
  ToggleButton,
  ToggleButtonGroup,
  useTheme,
  alpha,
  Pagination,
} from "@mui/material";
import {
  Add as AddIcon,
  FileDownload as ExportIcon,
  FilterList as FilterIcon,
  ViewList as ViewListIcon,
  ViewModule as ViewModuleIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MoreVert as MoreVertIcon,
  Star as StarIcon,
  Inventory as InventoryIcon,
  NavigateNext as NavigateNextIcon,
} from "@mui/icons-material";
import { CustomPagination } from "../share/Pagination/Pagination";
import SearchBox from "../Componnets/SearchBox/SearchBox";

// Placeholder for MOCK_PRODUCTS to ensure self-contained functionality
const MOCK_PRODUCTS = Array.from({ length: 50 }).map((_, i) => ({
  id: `PROD-${1000 + i}`,
  name: `Premium Wireless Headphones Gen ${i + 1}`,
  image: `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop`,
  stock: Math.floor(Math.random() * 100),
  price: Math.floor(Math.random() * 500) + 50,
  rating: (Math.random() * 2 + 3).toFixed(1),
  status: i % 3 === 0 ? "In Stock" : i % 3 === 1 ? "Low Stock" : "Out of Stock",
  createdAt: "2023-10-12",
  updatedAt: "2023-11-05",
  addedBy: { name: "Admin", avatar: "" },
}));

const ProductsList = () => {
  const theme = useTheme();

  const [view, setView] = useState("list");
  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState(10);
  const [searchQuery] = useState("");

  // Handlers
  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const handleViewChange = (event, nextView) => {
    if (nextView !== null) setView(nextView);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "In Stock":
        return "success";
      case "Low Stock":
        return "warning";
      case "Out of Stock":
        return "error";
      default:
        return "default";
    }
  };

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(
      (product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const totalPages = Math.ceil(filteredProducts.length / rowsPerPage);

  const pagedProducts = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return filteredProducts.slice(start, start + rowsPerPage);
  }, [filteredProducts, page, rowsPerPage]);

  // text-md equivalent font size
  const tableFontSize = "0.9375rem";

  return (
    <Box
      className='!bg-background dark:!bg-background text-primery dark:text-primery'
      sx={{
        minHeight: "100vh",
        py: 4,
      }}
    >
      <Container maxWidth='xl' className=' !bg-background dark:!bg-background'>
        {/* Header Section */}
        <Box
          sx={{
            mb: 4,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Stack spacing={1}>
            <Typography
              variant='h4'
              fontWeight='700'
              className='text-primery dark:text-primery'
            >
              Products
            </Typography>
            <Breadcrumbs
              separator={<NavigateNextIcon fontSize='small' />}
              aria-label='breadcrumb'
              className='text-primery dark:text-primery'
            >
              <Link underline='hover' color='inherit' href='#'>
                Dashboard
              </Link>
              <Typography className='text-primery dark:text-primery'>
                Product List
              </Typography>
            </Breadcrumbs>
          </Stack>

          <Stack direction='row' spacing={2}>
            <button className='btn-primary'>
              <ExportIcon />
              Export
            </button>
            <button className='btn-primary'>
              <AddIcon /> Add Product
            </button>
          </Stack>
        </Box>

        {/* Toolbar Section */}
        <Paper
          variant='outlined'
          sx={{ p: 2, mb: 3, borderRadius: 2, boxShadow: "none" }}
          className='!bg-background dark:!bg-background border-gray-200 dark:border-gray-800'
        >
          <Grid container spacing={2} alignItems='center'>
            <Grid
              item
              xs={12}
              md={6}
              className='!bg-background dark:!bg-background'
            >
              <SearchBox />
            </Grid>
            <Grid item xs={12} md={6}>
              <Stack
                direction='row'
                spacing={1}
                justifyContent={{ xs: "flex-start", md: "flex-end" }}
              >
                <Button
                  startIcon={<FilterIcon />}
                  variant='text'
                  color='inherit'
                  className='text-primery dark:text-primery'
                >
                  Filters
                </Button>
                <ToggleButtonGroup
                  value={view}
                  exclusive
                  onChange={handleViewChange}
                  size='small'
                >
                  <ToggleButton value='list'>
                    <ViewListIcon
                      fontSize='small'
                      className='text-primery dark:text-primery'
                    />
                  </ToggleButton>
                  <ToggleButton value='grid'>
                    <ViewModuleIcon
                      fontSize='small'
                      className='text-primery dark:text-primery'
                    />
                  </ToggleButton>
                </ToggleButtonGroup>
              </Stack>
            </Grid>
          </Grid>
        </Paper>

        {/* Table Section */}
        <Paper
          variant='outlined'
          sx={{ borderRadius: 2, overflow: "hidden", boxShadow: "none" }}
          className='!bg-background dark:!bg-background border-gray-200 dark:border-gray-800'
        >
          <TableContainer>
            <Table sx={{ minWidth: 1100 }}>
              <TableHead
                sx={{ bgcolor: alpha(theme.palette.primary.main, 0.03) }}
              >
                <TableRow>
                  {[
                    "Product ID",
                    "Product",
                    "Stock",
                    "Price",
                    "Rating",
                    "Status",
                    "Created At",
                    "Who Added",
                    "Actions",
                  ].map((head) => (
                    <TableCell
                      key={head}
                      sx={{ fontWeight: 700, fontSize: "0.95rem" }}
                      className='!text-primery dark:!text-primery'
                    >
                      {head}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {pagedProducts.map((product) => (
                  <TableRow
                    key={product.id}
                    hover
                    className=' hover:!bg-hover dark:hover:!bg-hover transation-colors duration-500 case-in-out cursor-pointer'
                  >
                    <TableCell sx={{ fontSize: tableFontSize }}>
                      <Typography
                        variant='body2'
                        fontWeight='600'
                        color='primary'
                        sx={{ fontSize: tableFontSize }}
                      >
                        {product.id}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ fontSize: tableFontSize }}>
                      <Stack direction='row' spacing={2} alignItems='center'>
                        <Avatar
                          variant='rounded'
                          src={product.image}
                          sx={{
                            width: 40,
                            height: 40,
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                          }}
                        >
                          <InventoryIcon fontSize='small' />
                        </Avatar>
                        <Typography
                          variant='body2'
                          fontWeight='600'
                          noWrap
                          sx={{ maxWidth: 180, fontSize: tableFontSize }}
                          className='text-primery dark:text-primery'
                        >
                          {product.name}
                        </Typography>
                      </Stack>
                    </TableCell>

                    <TableCell sx={{ minWidth: 120 }}>
                      <Stack spacing={0.5}>
                        <Typography
                          variant='caption'
                          sx={{ fontSize: "0.75rem" }}
                          className='text-primery dark:text-primery opacity-70'
                        >
                          {product.stock} units
                        </Typography>
                        <LinearProgress
                          variant='determinate'
                          value={product.stock}
                          color={
                            product.stock < 20
                              ? "error"
                              : product.stock < 50
                              ? "warning"
                              : "success"
                          }
                          sx={{ height: 7, borderRadius: 3 }}
                        />
                      </Stack>
                    </TableCell>

                    <TableCell
                      sx={{ fontSize: tableFontSize, fontWeight: 600 }}
                      className='text-primery dark:text-primery'
                    >
                      ${product.price.toLocaleString()}
                    </TableCell>

                    <TableCell sx={{ fontSize: tableFontSize }}>
                      <Stack direction='row' spacing={0.5} alignItems='center'>
                        <StarIcon sx={{ color: "#ffc107", fontSize: 16 }} />
                        <Typography
                          variant='body2'
                          sx={{ fontSize: tableFontSize }}
                          className='text-primery dark:text-primery'
                        >
                          {product.rating}
                        </Typography>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={product.status}
                        size='small'
                        sx={{
                          fontWeight: 700,
                          fontSize: "0.7rem",
                          borderRadius: "6px",
                          bgcolor: alpha(
                            theme.palette[getStatusColor(product.status)].main,
                            0.1
                          ),
                          color:
                            theme.palette[getStatusColor(product.status)].dark,
                        }}
                      />
                    </TableCell>

                    <TableCell
                      sx={{ fontSize: tableFontSize, opacity: 0.8 }}
                      className='text-primery dark:text-primery'
                    >
                      {product.createdAt}
                    </TableCell>

                    <TableCell sx={{ fontSize: tableFontSize }}>
                      <Stack direction='row' spacing={1} alignItems='center'>
                        <Avatar
                          src={product.addedBy.avatar}
                          sx={{ width: 24, height: 24 }}
                        />
                        <Typography
                          variant='caption'
                          sx={{ fontSize: "0.75rem" }}
                          className='text-primery dark:text-primery'
                        >
                          {product.addedBy.name}
                        </Typography>
                      </Stack>
                    </TableCell>

                    <TableCell align='right'>
                      <Stack
                        direction='row'
                        spacing={0.5}
                        justifyContent='flex-end'
                      >
                        <IconButton size='small' color='primary'>
                          <EditIcon fontSize='small' />
                        </IconButton>
                        <IconButton size='small' color='error'>
                          <DeleteIcon fontSize='small' />
                        </IconButton>
                        <IconButton
                          size='small'
                          className='text-primery dark:text-primery'
                        >
                          <MoreVertIcon fontSize='small' />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {/* New Pagination Implementation */}
          <CustomPagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
          />
        </Paper>
      </Container>
    </Box>
  );
};

export default ProductsList;
