/**
=========================================================
* Material Dashboard 2 React - v2.2.0
=========================================================

* Product Page: https://www.creative-tim.com/product/material-dashboard-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// react-router-dom components
import { Link } from "react-router-dom";

// @mui material components
import Card from "@mui/material/Card";
import Checkbox from "@mui/material/Checkbox";
import Grid from "@mui/material/Grid";
// Material Dashboard 2 React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";
import MDButton from "components/MDButton";
import React, { useState } from 'react';
import { registerUser } from '../../api/index';
// Authentication layout components
import CoverLayout from "layouts/authentication/components/CoverLayout";

// Images
import bgImage from "assets/images/bg-sign-up-cover.jpeg";

function Cover() {
  const [formErrors, setFormErrors] = useState({
    firstName: '',
    lastName: '',
    birthDate: '',
    username: '',
    email: '',
    password: '',
  });
    const [formData, setFormData] = useState({
      firstName: '',
      lastName: '',
      birthDate: '',
      username: '',
      email: '',
      password: '',
      
    });
  
    const handleInputChange = (e) => {
      const { name, value } = e.target;
      console.log(`Input changed - Name: ${name}, Value: ${value}`);
      setFormData({ ...formData, [name]: value });
      setFormErrors({ ...formErrors, [name]: '' });
    };
  
    const handleRegister = async (e) => {
      e.preventDefault();
      console.log('Form Data:', formData);
      const requiredFields = ['username', 'email', 'birthDate', 'firstName', 'lastName', 'password'];
  const errors = {};
  requiredFields.forEach(field => {
    if (!formData[field]) {
      errors[field] = 'Ce champ est obligatoire';
    }
  });

  setFormErrors(errors);

  if (Object.keys(errors).length > 0) {
    console.error('Veuillez remplir tous les champs requis.');
    return;
  }

  try {
    await registerUser(formData);
    console.log('User registered successfully!');
  } catch (error) {
    console.error('Registration failed:', error);
  }
     
    };
  return (
    <CoverLayout image={bgImage}>
      <Card sx={{width: "400px", padding: 0,justifyContent: "center", alignItems: "center"}}>
        <MDBox
          variant="gradient"
          bgColor="error"
          borderRadius="lg"
          coloredShadow="error"
          mx={2}
          mt={-3}
          p={3}
          mb={1}
          textAlign="center"
        >
          <MDTypography variant="h4" fontWeight="medium" color="white" mt={1}>
            Join us today
          </MDTypography>
          <MDTypography display="block" variant="button" color="white" my={1}>
            Enter your email and password to register
          </MDTypography>
        </MDBox>
        <MDBox pt={4} pb={3} px={3}>
          <MDBox component="form" role="form">
            <MDBox component="form" role="form">
              <Grid container spacing={10} justifyContent="center">
                <Grid item xs={12} md={6}>
                  <MDBox mb={4}>
                    <MDInput type="text" label="FirstName" name="firstName" variant="standard" fullWidth  onChange={handleInputChange} error={!!formErrors.firstName} helperText={formErrors.firstName}/>
                  </MDBox>
                  <MDBox mb={4}>
                    <MDInput type="text" label="LastName" name="lastName" variant="standard" fullWidth  onChange={handleInputChange} error={!!formErrors.lastName} helperText={formErrors.lastName}/>
                  </MDBox>
                  <MDBox mb={4}>
                    <MDInput type="text" label="UserName" name="username" variant="standard" fullWidth  onChange={handleInputChange} error={!!formErrors.username} helperText={formErrors.username} />
                  </MDBox>
                  
                </Grid>
                <Grid item xs={12} md={6}>
                  
                  <MDBox mb={4} mt={2}>
                    <MDInput type="Date" label="" name="birthDate" variant="standard" onChange={handleInputChange} fullWidth  error={!!formErrors.birthDate} helperText={formErrors.birthDate} />
                  </MDBox>
                  <MDBox mb={4} mt={3}>
                    <MDInput type="email" label="Email" name="email" variant="standard" onChange={handleInputChange} fullWidth  error={!!formErrors.email} helperText={formErrors.email} />
                  </MDBox>
                  <MDBox mb={4}>
                    <MDInput type="password" label="Password" name="password" variant="standard" onChange={handleInputChange} fullWidth  error={!!formErrors.password} helperText={formErrors.password}/>
                  </MDBox>
                </Grid>
              </Grid>

              <Checkbox />
              <MDTypography
                variant="button"
                fontWeight="regular"
                color="text"
                sx={{ cursor: "pointer", userSelect: "none", ml: -1 }}
              >
                &nbsp;&nbsp;I agree the&nbsp;
              </MDTypography>
              <MDTypography
                component="a"
                href="#"
                variant="button"
                fontWeight="bold"
                color="black"
                textGradient
              >
                Terms and Conditions
              </MDTypography>
            </MDBox>
            <MDBox mt={4} mb={1}>
              <MDButton variant="gradient" color="error" fullWidth onClick={handleRegister}>
                sign in
              </MDButton>
            </MDBox>
            <MDBox mt={3} mb={1} textAlign="center">
              <MDTypography variant="button" color="text">
                Already have an account?{" "}
                <MDTypography
                  component={Link}
                  to="/authentication/sign-in"
                  variant="button"
                  color="black"
                  fontWeight="medium"
                  textGradient
                >
                  Sign In
                </MDTypography>
              </MDTypography>
            </MDBox>
          </MDBox>
        </MDBox>
      </Card>
    </CoverLayout>
  );
}

export default Cover;
