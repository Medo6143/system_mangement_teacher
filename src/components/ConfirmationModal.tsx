import React from 'react';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const style = {
  position: 'absolute' as 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  borderRadius: '8px',
  boxShadow: 24,
  p: 4,
  textAlign: 'center',
};

interface ConfirmationModalProps {
  open: boolean;
  handleClose: () => void;
  handleConfirm: () => void;
  message: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ open, handleClose, handleConfirm, message }) => (
  <Modal open={open} onClose={handleClose}>
    <Box sx={style}>
      <Typography variant="h6" component="h2" gutterBottom>
        تأكيد
      </Typography>
      <Typography variant="body1" gutterBottom>
        {message}
      </Typography>
      <Button variant="contained" color="primary" onClick={handleConfirm} sx={{ m: 1 }}>
        تأكيد
      </Button>
      <Button variant="outlined" onClick={handleClose} sx={{ m: 1 }}>
        إلغاء
      </Button>
    </Box>
  </Modal>
);

export default ConfirmationModal;
