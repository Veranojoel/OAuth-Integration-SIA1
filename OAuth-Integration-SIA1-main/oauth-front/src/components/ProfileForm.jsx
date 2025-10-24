import { useState } from "react";
import { Box, TextField, Button, Snackbar, Alert } from "@mui/material";

export default function ProfileForm({ user, setUser }) {
  const [displayName, setDisplayName] = useState(user?.name || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [alert, setAlert] = useState({
    open: false,
    severity: "success",
    message: "",
  });

  const handleSubmit = () => {
    fetch("http://localhost:8080/profile", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ displayName, bio }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to update profile");
        return res.json();
      })
      .then((updatedUser) => {
        setUser(updatedUser);
        setAlert({
          open: true,
          severity: "success",
          message: "Profile updated successfully!",
        });
      })
      .catch((err) => {
        console.error(err);
        setAlert({
          open: true,
          severity: "error",
          message: "Error updating profile.",
        });
      });
  };

  return (
    <Box sx={{ maxWidth: 400, margin: "auto", mt: 4 }}>
      <TextField
        label="Display Name"
        fullWidth
        value={displayName}
        onChange={(e) => setDisplayName(e.target.value)}
        sx={{ mb: 2 }}
      />
      <TextField
        label="Bio"
        fullWidth
        multiline
        rows={4}
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        sx={{ mb: 2 }}
      />
      <Button variant="contained" onClick={handleSubmit}>
        Save
      </Button>

      <Snackbar
        open={alert.open}
        autoHideDuration={3000}
        onClose={() => setAlert({ ...alert, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setAlert({ ...alert, open: false })}
          severity={alert.severity}
          sx={{ width: "100%" }}
        >
          {alert.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
