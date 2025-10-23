import { useState, useEffect } from "react";
import { Button, TextField } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import GoogleIcon from "@mui/icons-material/Google";
import GitHubIcon from "@mui/icons-material/GitHub";
import Containerr from "./Container";

const theme = createTheme({
  palette: {
    google: { main: "#ff9800", contrastText: "#fff" },
    github: { main: "#24292f", contrastText: "#fff" },
  },
});

const loginWithGithub = () => {
  window.location.href = "http://localhost:8080/oauth2/authorization/github";
};

const loginWithGoogle = () => {
  window.location.href = "http://localhost:8080/oauth2/authorization/google";
};

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/user", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => console.log("User:", data));
  }, []);

  return (
    <>
      <Containerr>
        <h1>WELCOME TO SIA1 CLASS</h1>
        <p>Register and log in to access exclusive content.</p>
      </Containerr>
      <Containerr>
        <Button variant="text" onClick={() => setIsLogin(true)}>
          Sign In
        </Button>
        |
        <Button variant="text" onClick={() => setIsLogin(false)}>
          Sign Up
        </Button>
        {isLogin ? (
          <>
            <h2>SIGN IN WITH</h2>
            <ThemeProvider theme={theme}>
              <Button
                variant="contained"
                color="google"
                size="large"
                startIcon={<GoogleIcon />}
                onClick={loginWithGoogle}
              >
                Google
              </Button>{" "}
              or{" "}
              <Button
                variant="contained"
                color="github"
                size="large"
                startIcon={<GitHubIcon />}
                onClick={loginWithGithub}
              >
                Github
              </Button>
            </ThemeProvider>
          </>
        ) : (
          <>
            <h2>SIGN UP WITH</h2>
            <ThemeProvider theme={theme}>
              <Button
                variant="contained"
                color="google"
                size="large"
                startIcon={<GoogleIcon />}
                onClick={loginWithGoogle}
              >
                Google
              </Button>{" "}
              or{" "}
              <Button
                variant="contained"
                color="github"
                size="large"
                startIcon={<GitHubIcon />}
                onClick={loginWithGithub}
              >
                Github
              </Button>
            </ThemeProvider>
          </>
        )}
      </Containerr>
    </>
  );
}
