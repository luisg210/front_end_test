import { Clear, SearchOutlined } from "@mui/icons-material";
import { Button, Grid, TextField } from "@mui/material";
import { useState } from "react";

export const ProductSearch = ({
  onSearch,
}: {
  onSearch: (search: string) => void;
}) => {
  const [search, setSearch] = useState("");

  const handleClear = () => {
    setSearch("");
    onSearch("");
  };

  return (
    <Grid
      width={"80%"}
      container
      marginX={"auto"}
      spacing={1}
      alignItems="center"
      marginTop={2}
    >
      <Grid width={"80%"} bgcolor={"var(--card)"}>
        <TextField
          label="Buscar"
          variant="outlined"
          fullWidth
          color="success"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Grid>

      <Grid>
        <Button
          sx={{ color: ["var(--accent)"] }}
          onClick={() => onSearch(search)}
        >
          <SearchOutlined />
        </Button>
      </Grid>

      {search.length > 0 && (
        <Grid>
          <Button sx={{ color: ["var(--error)"] }} onClick={handleClear}>
            <Clear />
          </Button>
        </Grid>
      )}
    </Grid>
  );
};
