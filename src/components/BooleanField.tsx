import {
  Stack,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { BooleanFieldProps } from "../types/BooleanFieldProps";

const BooleanField = ({ label, value, onChange }: BooleanFieldProps) => {
  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{
        alignItems: "center",
      }}
    >
      <Typography
        sx={{
          minWidth: 140,
          fontWeight: 500,
        }}
      >
        {label}:
      </Typography>

      <ToggleButtonGroup
        exclusive
        value={value}
        onChange={(_, newValue) => {
          if (newValue !== null) {
            onChange(newValue);
          }
        }}
        size="small"
      >
        <ToggleButton value={true}>
          <CheckIcon color="success" />
        </ToggleButton>

        <ToggleButton value={false}>
          <CloseIcon color="error" />
        </ToggleButton>
      </ToggleButtonGroup>
    </Stack>
  );
};

export default BooleanField;
