import { Box, Button, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { authActions } from "../store";
import { useNavigate, useLocation } from "react-router-dom";
import config from "../config";
import { useStyles } from "./utils";
import { lightTheme, darkTheme } from "../utils/theme";

const Login = () => {
  const classes = useStyles();
  const location = useLocation();
  const naviagte = useNavigate();
  const dispath = useDispatch();
  const { isSignupButtonPressed } = location.state || {};
  
  const isDark = useSelector((state) => state.theme.isDarkmode);
  const theme = isDark ? darkTheme : lightTheme;

  const [inputs, setInputs] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [isSignup, setIsSignup] = useState(isSignupButtonPressed || false);
  const handleChange = (e) => {
    setInputs((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };
  useEffect(() => {
    setIsSignup(isSignupButtonPressed);
  }, [isSignupButtonPressed]);
  const sendRequest = async (type = "login") => {
    try {
      const requestData = type === "signup" 
        ? {
            name: inputs.name,
            email: inputs.email,
            password: inputs.password,
          }
        : {
            email: inputs.email,
            password: inputs.password,
          };
      
      const res = await axios.post(`${config.BASE_URL}/api/users/${type}`, requestData);
      
      return res.data;
    } catch (err) {
      console.error("Login/Signup Error:", err.response?.data?.message || err.message);
      throw err;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate inputs
    if (!inputs.email || !inputs.password) {
      alert("Please fill in all required fields");
      return;
    }
    
    if (isSignup && !inputs.name) {
      alert("Please enter your name");
      return;
    }
    
    if (isSignup) {
      sendRequest("signup")
        .then((data) => localStorage.setItem("userId", data.user._id))
        .then(() => dispath(authActions.login()))
        .then(() => naviagte("/blogs"))
        .catch((err) => {
          alert(err.response?.data?.message || "Signup failed. Please try again.");
        });
    } else {
      sendRequest()
        .then((data) => localStorage.setItem("userId", data.user._id))
        .then(() => dispath(authActions.login()))
        .then(() => naviagte("/blogs"))
        .catch((err) => {
          alert(err.response?.data?.message || "Login failed. Please check your credentials.");
        });
    }
  };
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: theme.gradient,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <form onSubmit={handleSubmit}>
        <Box
          maxWidth={450}
          display="flex"
          flexDirection={"column"}
          alignItems="center"
          justifyContent={"center"}
          sx={{
            background: theme.backdrop,
            backdropFilter: 'blur(20px)',
            boxShadow: theme.shadow,
            padding: 4,
            margin: "auto",
            borderRadius: 4,
            border: `1px solid ${theme.border}`,
          }}
        >
          <Typography 
            variant="h3" 
            padding={3} 
            textAlign="center"
            className={classes.gradientText}
            sx={{ 
              fontWeight: 700, 
              marginBottom: 2,
              color: theme.text,
              background: isDark ? theme.gradientPrimary : 'none',
              backgroundClip: isDark ? 'text' : 'unset',
              WebkitBackgroundClip: isDark ? 'text' : 'unset',
              WebkitTextFillColor: isDark ? 'transparent' : 'unset',
            }}
          >
            {isSignup ? "Create Account" : "Welcome Back"}
          </Typography>
          
          {isSignup && (
            <TextField
              name="name"
              onChange={handleChange}
              value={inputs.name}
              placeholder="Full Name"
              margin="normal"
              fullWidth
              className={classes.input}
              sx={{ 
                marginBottom: 2,
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: theme.border,
                  },
                  '&:hover fieldset': {
                    borderColor: theme.primary,
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: theme.primary,
                  },
                },
                '& .MuiInputLabel-root': {
                  color: theme.textSof,
                },
                '& .MuiInputBase-input': {
                  color: theme.text,
                },
              }}
            />
          )}
          
          <TextField
            name="email"
            onChange={handleChange}
            value={inputs.email}
            type={"email"}
            placeholder="Email Address"
            margin="normal"
            fullWidth
            className={classes.input}
            sx={{ 
              marginBottom: 2,
              '& .MuiOutlinedInput-root': {
                '& fieldset': {
                  borderColor: theme.border,
                },
                '&:hover fieldset': {
                  borderColor: theme.primary,
                },
                '&.Mui-focused fieldset': {
                  borderColor: theme.primary,
                },
              },
              '& .MuiInputLabel-root': {
                color: theme.textSof,
              },
              '& .MuiInputBase-input': {
                color: theme.text,
              },
            }}
          />
          
          <TextField
            name="password"
            onChange={handleChange}
            value={inputs.password}
            type={"password"}
            placeholder="Password"
            margin="normal"
            fullWidth
            className={classes.input}
            sx={{ 
              marginBottom: 3,
              '& .MuiOutlinedInput-root': {
                '& fieldset': {
                  borderColor: theme.border,
                },
                '&:hover fieldset': {
                  borderColor: theme.primary,
                },
                '&.Mui-focused fieldset': {
                  borderColor: theme.primary,
                },
              },
              '& .MuiInputLabel-root': {
                color: theme.textSof,
              },
              '& .MuiInputBase-input': {
                color: theme.text,
              },
            }}
          />
          
          <Button
            type="submit"
            variant="contained"
            className={classes.button}
            fullWidth
            sx={{ 
              marginBottom: 2,
              background: theme.gradientPrimary,
              '&:hover': {
                background: theme.gradientSecondary,
              },
            }}
          >
            {isSignup ? "Create Account" : "Sign In"}
          </Button>
          
          <Button
            onClick={() => setIsSignup(!isSignup)}
            variant="text"
            sx={{ 
              borderRadius: 3,
              color: theme.primary,
              fontWeight: 600,
              '&:hover': {
                backgroundColor: `${theme.primary}10`,
              },
            }}
          >
            {isSignup ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
          </Button>
        </Box>
      </form>
    </div>
  );
};

export default Login;
