import { useState, useEffect } from "react";
import { Avatar, Box } from "@mui/material";
import Containerr from "./Container";

export default function HomePage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8080/user", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch((err) => console.error("Error fetching user:", err));
  }, []);

  return (
    <Containerr>
      <Box textAlign="center" mt={4}>
        <Avatar
          alt={user?.name || "User Avatar"}
          src={user?.picture || "/static/images/avatar/1.jpg"}
          sx={{ width: 100, height: 100, margin: "auto" }}
        />
        <h5>Welcome Back, {user?.name || "User"}!</h5>
        <p>{user?.email || "No email found"}</p>
      </Box>
    </Containerr>
  );
}
