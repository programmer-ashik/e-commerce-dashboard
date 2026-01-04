import { Alert, Snackbar } from "@mui/material";
import React from "react";

const DeleteProductsModal = ({ snackbar, setSnackbar }) => {
  return (
    <Snackbar
      open={snackbar.open}
      autoHideDuration={4000}
      onClose={() => setSnackbar({ ...snackbar, open: false })}
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
    >
      <Alert
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        severity={snackbar.severity}
        variant='filled'
        sx={{ borderRadius: 3 }}
      >
        {snackbar.message}
      </Alert>
    </Snackbar>
  );
};

export default DeleteProductsModal;
