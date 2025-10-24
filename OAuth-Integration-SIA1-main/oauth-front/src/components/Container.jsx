import { Box } from "@mui/material";

export default function Containerr({ children }) {
  return (
    <Box
      sx={{
        maxWidth: 600,
        margin: "20px auto",
        padding: 5,
        boxShadow: "0 5px 10px rgba(0, 0, 0, 0.1)",
        borderRadius: 2,
        backgroundColor: "#ffffffff",
        textAlign: "center",
      }}
    >
      {children}
    </Box>
  );
}
