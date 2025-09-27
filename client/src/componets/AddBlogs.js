import { Box, Button, InputLabel, TextField, Typography } from "@mui/material";
import axios from "axios";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import config from "../config";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStyles } from "./utils";
import placeholderImg from "../placeholder.jpg"
import { useSelector } from "react-redux";
import { lightTheme, darkTheme } from "../utils/theme";
import { validateImageURL, testImageLoad } from "../utils/imageUtils";

const labelStyles = { mb: 1, mt: 2, fontSize: "24px", fontWeight: "bold" };

const AddBlogs = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  const isDark = useSelector((state) => state.theme.isDarkmode);
  const theme = isDark ? darkTheme : lightTheme;
  
  const [inputs, setInputs] = useState({
    title: "",
    description: "",
    imageURL: "",
  });
  
  const [imagePreview, setImagePreview] = useState(null);
  const [imageError, setImageError] = useState(false);

  const handleChange = (e) => {
    setInputs((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageURLChange = async (e) => {
    const url = e.target.value;
    setInputs(prev => ({ ...prev, imageURL: url }));
    setImageError(false);
    
    if (url && validateImageURL(url)) {
      // Test if image loads
      const canLoad = await testImageLoad(url);
      if (canLoad) {
        setImagePreview(url);
        setImageError(false);
      } else {
        setImagePreview(null);
        setImageError(true);
      }
    } else if (url) {
      setImageError(true);
      setImagePreview(null);
    } else {
      setImagePreview(null);
      setImageError(false);
    }
  };

  const sendRequest = async () => {
    try {
      // Check if user is logged in
      const userId = localStorage.getItem("userId");
      if (!userId) {
        throw new Error("User not logged in");
      }
      
      const res = await axios.post(`${config.BASE_URL}/api/blogs/add`, {
        title: inputs.title,
        desc: inputs.description,
        img: inputs.imageURL.trim() === "" ? placeholderImg : inputs.imageURL,
        user: userId,
      });
      return res.data;
    } catch (err) {
      console.log("Error:", err);
      throw err;
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check if user is logged in
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("Please login first to create a blog post");
      navigate("/login");
      return;
    }
    
    // Check if required fields are filled
    if (!inputs.title || !inputs.description) {
      alert("Please fill in title and description");
      return;
    }
    
    sendRequest()
      .then((data) => {
        navigate("/blogs");
      })
      .catch((error) => {
        console.error("Error creating blog:", error);
        if (error.response?.status === 400) {
          alert("Error creating blog. Please check your input and try again.");
        } else {
          alert("Error creating blog. Please try again.");
        }
      });
  };
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: theme.gradient,
      padding: '20px'
    }}>
      <form onSubmit={handleSubmit}>
        <Box
          sx={{
            background: theme.backdrop,
            backdropFilter: 'blur(20px)',
            borderRadius: 4,
            boxShadow: theme.shadow,
            padding: 4,
            margin: "auto",
            marginTop: 3,
            display: "flex",
            flexDirection: "column",
            width: { xs: "95%", sm: "80%", md: "70%", lg: "60%" },
            maxWidth: 800,
            border: `1px solid ${theme.border}`,
          }}
        >
          <Typography
            className={classes.gradientText}
            padding={3}
            variant="h3"
            textAlign={"center"}
            sx={{ 
              fontWeight: 700,
              marginBottom: 3,
              color: theme.text,
              background: isDark ? theme.gradientPrimary : 'none',
              backgroundClip: isDark ? 'text' : 'unset',
              WebkitBackgroundClip: isDark ? 'text' : 'unset',
              WebkitTextFillColor: isDark ? 'transparent' : 'unset',
            }}
          >
            Create Your Blog Post
          </Typography>
          
          <InputLabel className={classes.font} sx={{ ...labelStyles, color: theme.primary }}>
            Title
          </InputLabel>
          <TextField
            className={`${classes.font} ${classes.input}`}
            name="title"
            onChange={handleChange}
            value={inputs.title}
            margin="normal"
            variant="outlined"
            placeholder="Enter your blog title..."
            fullWidth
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
          
          <InputLabel className={classes.font} sx={{ ...labelStyles, color: theme.primary }}>
            Description
          </InputLabel>
          <TextareaAutosize
            className={classes.font}
            name="description"
            onChange={handleChange}
            minRows={8}
            value={inputs.description}
            placeholder="Write your blog content here..."
            style={{
              padding: '16px',
              borderRadius: '12px',
              border: `2px solid ${theme.border}`,
              fontSize: '16px',
              fontFamily: "'Poppins', 'Roboto', sans-serif",
              resize: 'vertical',
              minHeight: '200px',
              transition: 'all 0.3s ease',
              background: theme.bgCard,
              color: theme.text,
              '&:focus': {
                outline: 'none',
                borderColor: theme.primary,
                boxShadow: `0 0 0 3px ${theme.primary}20`,
              },
            }}
          />
          
          <InputLabel className={classes.font} sx={{ ...labelStyles, color: theme.primary }}>
            Image URL (Optional)
          </InputLabel>
          <TextField
            className={`${classes.font} ${classes.input}`}
            name="imageURL"
            onChange={handleImageURLChange}
            value={inputs.imageURL}
            margin="normal"
            variant="outlined"
            placeholder="https://example.com/image.jpg"
            fullWidth
            error={imageError}
            helperText={imageError ? "Invalid image URL or image cannot be loaded" : ""}
            sx={{ 
              marginBottom: 2,
              '& .MuiOutlinedInput-root': {
                '& fieldset': {
                  borderColor: imageError ? '#f44336' : theme.border,
                },
                '&:hover fieldset': {
                  borderColor: imageError ? '#f44336' : theme.primary,
                },
                '&.Mui-focused fieldset': {
                  borderColor: imageError ? '#f44336' : theme.primary,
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
          
          {/* Image Preview */}
          {imagePreview && (
            <Box sx={{ marginBottom: 3, textAlign: 'center' }}>
              <Typography variant="body2" sx={{ color: theme.textSof, marginBottom: 1 }}>
                Image Preview:
              </Typography>
              <img
                src={imagePreview}
                alt="Preview"
                style={{
                  maxWidth: '100%',
                  maxHeight: '200px',
                  borderRadius: '8px',
                  border: `2px solid ${theme.border}`,
                }}
                onError={(e) => {
                  e.target.style.display = 'none';
                  setImageError(true);
                }}
              />
            </Box>
          )}
          
          <Button
            className={classes.button}
            variant="contained"
            type="submit"
            fullWidth
            sx={{ 
              background: theme.gradientPrimary,
              '&:hover': {
                background: theme.gradientSecondary,
              },
            }}
          >
            Publish Blog Post
          </Button>
        </Box>
      </form>
    </div>
  );
};

export default AddBlogs;
