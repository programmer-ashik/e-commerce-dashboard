import React from "react";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
const EditProductsModal = ({ editItem, setEditItem, handleUpdate }) => {
  return (
    <Dialog
      open={Boolean(editItem)}
      onClose={() => setEditItem(null)}
      maxWidth='sm'
      fullWidth
      PaperProps={{ sx: { borderRadius: 4 } }}
    >
      {editItem && (
        <>
          <DialogTitle sx={{ p: 3, fontWeight: 800 }}>
            Edit Order Information
          </DialogTitle>
          <DialogContent sx={{ p: 3 }}>
            <Stack spacing={3} sx={{ mt: 1 }}>
              <TextField
                fullWidth
                label='Order ID'
                value={editItem.id}
                onChange={(e) =>
                  setEditItem({ ...editItem, id: e.target.value })
                }
              />
              <Divider>
                <Typography variant='caption' color='text.secondary'>
                  Main Product Price
                </Typography>
              </Divider>
              <TextField
                fullWidth
                label='Price'
                type='number'
                value={editItem.products[0].price}
                onChange={(e) => {
                  const newProds = [...editItem.products];
                  newProds[0].price = parseFloat(e.target.value);
                  setEditItem({ ...editItem, products: newProds });
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>$</InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth
                label='Offer (%)'
                type='number'
                value={editItem.products[0].offer}
                onChange={(e) => {
                  const newProds = [...editItem.products];
                  newProds[0].offer = parseInt(e.target.value);
                  setEditItem({ ...editItem, products: newProds });
                }}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setEditItem(null)} color='inherit'>
              Cancel
            </Button>
            <Button
              onClick={handleUpdate}
              variant='contained'
              sx={{ borderRadius: 2, px: 4 }}
            >
              Save Changes
            </Button>
          </DialogActions>
        </>
      )}
    </Dialog>
  );
};

export default EditProductsModal;
