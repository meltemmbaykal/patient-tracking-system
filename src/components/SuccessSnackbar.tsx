import { Alert, Snackbar } from "@mui/material";
import { SuccessSnackbarProps } from "../types/Patient";

const SuccessSnackbar = ({ open, message, onClose }: SuccessSnackbarProps) => {
  return (
    <Snackbar
      open={open}
      autoHideDuration={5000}
      onClose={onClose}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      sx={{
        top: "40px !important",
        right: "0 !important",
      }}
    >
      <Alert
        severity="success"
        variant="filled"
        onClose={onClose}
        sx={{
          minWidth: 320,
          borderRadius: 2,
          fontWeight: 500,
        }}
      >
        {message}
      </Alert>
    </Snackbar>
  );
};

export default SuccessSnackbar;
