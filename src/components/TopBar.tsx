import {
  AppBar,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";

const TopBar = () => {
  const { t, i18n } = useTranslation();

  return (
    <AppBar position="static">
      <Toolbar sx={{ minHeight: 90 }}>
        <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            textAlign: "center",
            fontSize: { xs: "1.1rem", sm: "1.5rem" },
          }}
        >
          {t("title")}
        </Typography>

        <ToggleButtonGroup
          value={i18n.language}
          exclusive
          onChange={(_, lang) => {
            if (lang) i18n.changeLanguage(lang);
          }}
          size="small"
        >
          <ToggleButton
            value="tr"
            sx={{
              "&.Mui-selected": {
                backgroundColor: "#130c7c",
                color: "white",
                fontWeight: "bold",
                "&:hover": {
                  backgroundColor: "#16084a",
                },
              },
            }}
          >
            TR
          </ToggleButton>

          <ToggleButton
            value="en"
            sx={{
              "&.Mui-selected": {
                backgroundColor: "#130c7c",
                color: "white",
                fontWeight: "bold",
                "&:hover": {
                  backgroundColor: "#16084a",
                },
              },
            }}
          >
            EN
          </ToggleButton>
        </ToggleButtonGroup>
      </Toolbar>
    </AppBar>
  );
};

export default TopBar;
