import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  InputAdornment,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { getDepartmentLabel } from "../utils/departmentMap";
import { PatientToolbarProps } from "../types/Patient";

const PatientToolbar = ({
  searchName,
  setSearchName,
  department,
  departments,
  onDepartmentChange,
  t,
}: PatientToolbarProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mx: "10px",
        mb: 3,
        mt: 6,
        gap: 2,
        flexWrap: "wrap",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        <TextField
          size="small"
          label={t("searchName")}
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          sx={{
            width: 220,
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              backgroundColor: "#fff",
            },
          }}
          slotProps={{
            input: {
              endAdornment: searchName && (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setSearchName("")}>
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <FormControl
          size="small"
          sx={{
            width: 200,
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              backgroundColor: "#fff",
            },
          }}
        >
          <InputLabel sx={{ backgroundColor: "#fff", px: 0.5, zIndex: 1 }}>
            {t("department")}
          </InputLabel>

          <Select
            value={department}
            onChange={(e) => onDepartmentChange(e.target.value)}
          >
            <MenuItem value="">{t("departments.all")}</MenuItem>

            {departments.map((department) => (
              <MenuItem key={department} value={department}>
                {getDepartmentLabel(department, t)}
              </MenuItem>
            ))}
          </Select>

          {department && (
            <IconButton
              size="small"
              onClick={() => onDepartmentChange("")}
              sx={{
                position: "absolute",
                right: 32,
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 2,
              }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          )}
        </FormControl>
      </Box>
    </Box>
  );
};

export default PatientToolbar;
