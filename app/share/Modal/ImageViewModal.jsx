"use client";
import React from "react";
import { Modal, Box, Fade, IconButton } from "@mui/material";
import { Close } from "@mui/icons-material";
import Image from "next/image";

const ImageModal = ({ isOpen, onClose, imageUrl, altText = "View Image" }) => {
  if (!imageUrl) return null;

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "auto",
    maxWidth: "90vw",
    maxHeight: "90vh",
    outline: "none",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      closeAfterTransition
      aria-labelledby='image-modal-title'
    >
      <Fade in={isOpen}>
        <Box sx={style}>
          {/* Close Button */}
          <IconButton
            onClick={onClose}
            sx={{
              position: "absolute",
              top: -45,
              right: { xs: 0, md: -40 },
              color: "white",
              bgcolor: "rgba(0,0,0,0.2)",
              "&:hover": { bgcolor: "rgba(0,0,0,0.5)" },
            }}
          >
            <Close />
          </IconButton>

          {/* Image Container */}
          <div className='relative overflow-hidden rounded-lg shadow-2xl bg-white flex items-center justify-center'>
            {/* Using a standard img tag here is often safer for 
               dynamic "Full View" modals to maintain aspect ratio 
            */}
            <Image
              width={300}
              height={400}
              src={imageUrl}
              alt={altText}
              className='max-w-full max-h-[80vh] object-contain block'
            />
          </div>
        </Box>
      </Fade>
    </Modal>
  );
};

export default ImageModal;
