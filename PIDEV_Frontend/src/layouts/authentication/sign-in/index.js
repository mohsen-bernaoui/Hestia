import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Card from "@mui/material/Card";
import Switch from "@mui/material/Switch";
import Grid from "@mui/material/Grid";
import MuiLink from "@mui/material/Link";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GoogleIcon from "@mui/icons-material/Google";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";
import MDButton from "components/MDButton";
import BasicLayout from "layouts/authentication/components/BasicLayout";
import bgImage from "assets/images/eee.jpg";
import SuccessMessage from "../components/SuccessMessage";
import {Dialog, DialogActions, DialogContent, DialogTitle} from "@mui/material";
import Button from "@mui/material/Button";

function Basic() {
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [showErrorDialog, setShowErrorDialog] = useState(false);

  const closeSuccessMessage = () => {
    setShowSuccessMessage(false);
  };

  const closeErrorDialog = () => {
    setShowErrorDialog(false);
  };

  const handleToggleRememberMe = () => {
    setRememberMe(!rememberMe);
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3001/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password, rememberMe }),
      });

      if (!response.ok) {
        setShowErrorDialog(true);
        const data = await response.json();
        console.error("Login failed:", data.error);
      } else {
        const data = await response.json();
        console.log("Login successful. Token:", data.token);
        localStorage.setItem("token", data.token);
        localStorage.setItem("rememberMe", rememberMe.toString());
        console.log("Token stored in local storage.");
        setShowSuccessMessage(true);
        setTimeout(() => {
          navigate("/profile");
        }, 3000);
      }
    } catch (error) {
      console.error("An error occurred during login:", error);
    }
  };

  const AutoLogin = () => {
    useEffect(() => {
      const authToken = localStorage.getItem("token");
      const rememberMe = localStorage.getItem("rememberMe") === "true";

      const performAutoLogin = async () => {
        if (authToken && rememberMe) {
          try {
            const response = await fetch("http://localhost:3001/auth/profile", {
              method: "GET",
              headers: {
                Authorization: `Bearer ${authToken}`,
                "Content-Type": "application/json",
              },
            });

            if (response.ok) {
              const userData = await response.json();
              console.log("Auto login successful. User data:", userData);
              navigate("/profile");
            } else {
              console.error("Auto login failed:", response.statusText);
            }
          } catch (error) {
            console.error("Auto login error:", error);
          }
        }
      };

      performAutoLogin();
    }, []);

    return null;
  };

  return (
      <BasicLayout image={bgImage}>
        <Card>
          <MDBox
              variant="gradient"
              bgColor="error"
              borderRadius="lg"
              coloredShadow="error"
              mx={2}
              mt={-3}
              p={2}
              mb={1}
              textAlign="center"
          >
            <MDTypography variant="h4" fontWeight="medium" color="white" mt={1}>
              Sign in
            </MDTypography>
            <Grid container spacing={3} justifyContent="center" sx={{ mt: 1, mb: 2 }}>
              <Grid item xs={2}>
                <MDTypography component={MuiLink} href="#" variant="body1" color="white">
                  <LinkedInIcon color="inherit" />
                </MDTypography>
              </Grid>
              <Grid item xs={2}>
                <MDTypography component={MuiLink} href="#" variant="body1" color="white">
                  <GoogleIcon color="inherit" />
                </MDTypography>
              </Grid>
            </Grid>
          </MDBox>
          <MDBox pt={4} pb={3} px={3}>
            <div>
              {showSuccessMessage && <SuccessMessage onClose={closeSuccessMessage} />}
            </div>
            <MDBox component="form" role="form" onSubmit={handleLogin}>
              <MDBox mb={2}>
                <MDInput
                    type="email"
                    label="Email"
                    fullWidth
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
              </MDBox>
              <MDBox mb={2}>
                <MDInput
                    type="password"
                    label="Password"
                    fullWidth
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
              </MDBox>
              <MDBox display="flex" alignItems="center" ml={-1}>
                <Switch checked={rememberMe} onChange={handleToggleRememberMe} />
                <MDTypography
                    variant="button"
                    fontWeight="regular"
                    color="text"
                    onClick={handleToggleRememberMe}
                    sx={{ cursor: "pointer", userSelect: "none", ml: -1 }}
                >
                  &nbsp;&nbsp;Remember me
                </MDTypography>
              </MDBox>
              <MDBox mt={4} mb={1}>
                <MDButton type="submit" variant="gradient" color="error" fullWidth>
                  sign in
                </MDButton>
              </MDBox>
              <MDBox mt={3} mb={1} textAlign="center">
                <MDTypography variant="button" color="text">
                  Don&apos;t have an account?{" "}
                  <MDTypography
                      component={Link}
                      to="/authentication/sign-up"
                      variant="button"
                      color="black"
                      fontWeight="medium"
                      textGradient
                  >
                    Sign up
                  </MDTypography>
                </MDTypography>
              </MDBox>
            </MDBox>
          </MDBox>
        </Card>
        <AutoLogin />
        <Dialog open={showErrorDialog} onClose={closeErrorDialog}>
          <DialogTitle>Login Failed</DialogTitle>
          <DialogContent>
            <MDTypography variant="body1" fontWeight="regular">
              Unable to login. Please check your credentials and try again.
            </MDTypography>
          </DialogContent>
          <DialogActions>
            <Button onClick={closeErrorDialog} color="primary">
              OK
            </Button>
          </DialogActions>
        </Dialog>
      </BasicLayout>
  );
}

export default Basic;
