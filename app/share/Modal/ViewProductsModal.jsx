import { Close, Person, ShoppingCart, Star } from "@mui/icons-material";
import {
  Avatar,
  Box,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";

const ViewProductsModal = ({ viewItem, setViewItem, calculateTotal }) => {
  return (
    <Dialog
      open={Boolean(viewItem)}
      onClose={() => setViewItem(null)}
      maxWidth='md'
      fullWidth
      scroll='paper'
      PaperProps={{ sx: { borderRadius: 4 } }}
    >
      {viewItem && (
        <>
          <DialogTitle
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              p: 3,
            }}
            className='!bg-background dark:!bg-background !text-primery dark:!text-primery'
          >
            <Typography variant='h6' fontWeight={800}>
              Order Details: {viewItem.id}
            </Typography>
            <IconButton onClick={() => setViewItem(null)}>
              <Close className=' txet-primery dark:text-primery' />
            </IconButton>
          </DialogTitle>
          <DialogContent
            dividers
            sx={{ p: 4 }}
            className='!bg-background dark:!bg-background !text-primery dark:!text-primery'
          >
            <Grid container spacing={4}>
              {/* customer info */}
              <Grid
                item
                xs={12}
                md={5}
                className=' shadow-md dark:shadow-[0px_0px_4px_5px_rgba(0,0,0,0.3)] rounded-xl ml-2 mt-2'
              >
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 4,
                    textAlign: "center",
                  }}
                  className='!bg-background dark:!bg-background !text-primery dark:!text-primery'
                >
                  <Typography
                    variant='subtitle2'
                    gutterBottom
                    sx={{ display: "flex", alignItems: "center", gap: 1 }}
                    className='!text-primery dark:!text-primery'
                  >
                    <Person /> Customer Info
                  </Typography>
                  <Avatar
                    src={viewItem.user.avatar}
                    sx={{ width: 80, height: 80, mx: "auto", mb: 2 }}
                  />
                  <Typography
                    variant='h6'
                    className='!text-primery dark:!text-primery'
                  >
                    {viewItem.user.name}
                  </Typography>
                  <Typography
                    variant='body2'
                    className='!text-primery dark:!text-primery'
                  >
                    {viewItem.user.email}
                  </Typography>
                  {/* user address */}
                  <Typography className=' flex justify-center items-center gap-1 mt-2 !text-primery dark:!text-primery'>
                    <p>Country:</p>
                    {viewItem.user?.address || "Bangladesh"}
                  </Typography>
                </Box>
              </Grid>
              {/* products info */}
              <Grid item xs={12} md={7}>
                <Typography
                  variant='subtitle2'
                  color='primary'
                  gutterBottom
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                  className='!text-primery dark:!text-primery'
                >
                  <ShoppingCart /> Products
                </Typography>
                <Stack spacing={2}>
                  {viewItem.products.map((p, i) => (
                    <Box
                      key={i}
                      sx={{
                        display: "flex",
                        gap: 2,
                        p: 2,
                        bgcolor: "grey.50",
                        borderRadius: 3,
                      }}
                      className='!bg-background dark:!bg-background !text-primery dark:!text-primery border rounded-md !shadow-md'
                    >
                      <Avatar
                        src={p.image}
                        variant='rounded'
                        sx={{ width: 60, height: 60 }}
                      />
                      <Box
                        sx={{ flex: 1 }}
                        className=' !text-primery dark:!text-primery'
                      >
                        <Typography
                          variant='body2'
                          fontWeight={700}
                          className='!text-primery dark:!text-primery'
                        >
                          {p.name}
                        </Typography>
                        <Typography
                          variant='caption'
                          color='text.secondary'
                          display='block'
                          className='!text-primery dark:!text-primery'
                        >
                          {p.category} / {p.subCategory}
                        </Typography>
                        <Stack direction='row' spacing={1} mt={0.5}>
                          <Chip
                            label={`Stock: ${p.stock}`}
                            size='small'
                            sx={{ fontSize: 10 }}
                            className='!text-primery dark:!text-primery'
                          />
                          <Chip
                            label={`Rating: ${p.rating}`}
                            icon={<Star sx={{ fontSize: "12px !important" }} />}
                            size='small'
                            color='warning'
                            sx={{ fontSize: 10 }}
                          />
                        </Stack>
                      </Box>
                      <Box textAlign='right'>
                        <Typography
                          variant='body2'
                          fontWeight={700}
                          className='!text-primery dark:!text-primery'
                        >
                          ${p.price}
                        </Typography>
                        {p.offer > 0 && (
                          <Typography
                            variant='caption'
                            className='!text-primery dark:!text-primery'
                          >
                            -{p.offer}%
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  ))}
                </Stack>
                <Box
                  sx={{
                    mt: 3,
                    p: 2,
                    borderTop: "2px dashed #eee",
                    textAlign: "right",
                  }}
                  className='!bg-background dark:!bg-background !text-primery dark:!text-primery'
                >
                  <Typography variant='h5' fontWeight={900}>
                    Total: ${calculateTotal(viewItem.products)}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </DialogContent>
        </>
      )}
    </Dialog>
  );
};

export default ViewProductsModal;
