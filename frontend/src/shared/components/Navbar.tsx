import { useNavigate } from "react-router-dom";
import { AppBar, Button, IconButton, Toolbar, Typography } from "@mui/material";
import { MenuBook } from "@mui/icons-material";

export const Navbar = () => {
  const navigate = useNavigate();

  return (
    <AppBar
      position="fixed"
      sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, height: "auto" }}
      className="navbar"
    >
      <Toolbar>
        <IconButton
          color="inherit"
          edge="start"
          sx={{ mr: 2 }}
          onClick={() => navigate("/")}
        >
          <MenuBook />
        </IconButton>
        <Typography variant="h6" noWrap>
          <Button
            variant="text"
            onClick={() => navigate("/")}
            sx={{ color: ["var(--text)"] }}
          >
            Productos
          </Button>
        </Typography>
      </Toolbar>
    </AppBar>
  );
};
export default Navbar;
