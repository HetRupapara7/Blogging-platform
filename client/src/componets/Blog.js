import {
  Avatar,
  Box,
  Card,
  CardContent,
  CardHeader,
  CardMedia,
  IconButton,
  Typography,
} from "@mui/material";
import React from "react";
import ModeEditOutlineIcon from "@mui/icons-material/ModeEditOutline";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useStyles } from "./utils";
import config from "../config";
import placeholderImg from "../placeholder.jpg";
import { useSelector } from "react-redux";
import { lightTheme, darkTheme } from "../utils/theme";
import { handleImageError } from "../utils/imageUtils";

const Blogs = ({ title, desc, img, user, isUser, id }) => {
  const classes = useStyles();
  const navigate = useNavigate();
  const isDark = useSelector((state) => state.theme.isDarkmode);
  const theme = isDark ? darkTheme : lightTheme;
  
  const handleEdit = () => {
    navigate(`/myBlogs/${id}`);
  };
  const deleteRequest = async () => {
    try {
      const res = await axios.delete(`${config.BASE_URL}/api/blogs/${id}`);
      return res.data;
    } catch (err) {
      console.log("Error:", err);
      throw err;
    }
  };
  const handleDelete = () => {
    if (!id) {
      console.error("Blog ID is undefined");
      return;
    }
    deleteRequest()
      .then(() => navigate("/"))
      .then(() => navigate("/blogs"))
      .catch((error) => {
        console.error("Error deleting blog:", error);
      });
  };
  return (
    <div style={{ padding: '16px' }}>
      <Card
        className={classes.card}
        sx={{
          width: { xs: "100%", sm: "80%", md: "60%", lg: "50%" },
          margin: "auto",
          mt: 2,
          padding: 3,
          position: 'relative',
          overflow: 'hidden',
          background: theme.bgCard,
          color: theme.text,
          border: `1px solid ${theme.border}`,
          boxShadow: theme.shadow,
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: theme.gradientPrimary,
          },
        }}
      >
        {isUser && (
          <Box display="flex" sx={{ position: 'absolute', top: 16, right: 16, zIndex: 1 }}>
            <IconButton 
              onClick={handleEdit} 
              sx={{ 
                background: theme.gradientWarm,
                marginRight: 1,
                '&:hover': {
                  background: theme.gradientSunset,
                  transform: 'scale(1.1)',
                },
              }}
            >
              <ModeEditOutlineIcon sx={{ color: 'white' }} />
            </IconButton>
            <IconButton 
              onClick={handleDelete}
              sx={{ 
                background: theme.gradientSecondary,
                '&:hover': {
                  background: theme.gradientAccent,
                  transform: 'scale(1.1)',
                },
              }}
            >
              <DeleteForeverIcon sx={{ color: 'white' }} />
            </IconButton>
          </Box>
        )}
        
        <CardHeader
          avatar={
            <Avatar
              className={classes.font}
              sx={{ 
                background: theme.gradientPrimary,
                fontWeight: 600,
                fontSize: '18px',
              }}
              aria-label="recipe"
            >
              {user ? user.charAt(0).toUpperCase() : ""}
            </Avatar>
          }
          title={
            <Typography 
              variant="h5" 
              className={classes.font}
              sx={{ 
                fontWeight: 700,
                color: theme.text,
                marginTop: isUser ? 4 : 0,
              }}
            >
              {title}
            </Typography>
          }
          subheader={
            <Typography 
              variant="body2" 
              sx={{ 
                color: theme.textSof,
                fontWeight: 500,
              }}
            >
              {user}
            </Typography>
          }
        />
        
        <CardMedia 
          component="img" 
          height="250" 
          image={img || placeholderImg}
          alt={title || "Blog image"}
          sx={{
            borderRadius: '12px',
            margin: '0 16px',
            objectFit: 'cover',
            backgroundColor: theme.bgCard,
          }}
          onError={(e) => handleImageError(e, placeholderImg)}
          onLoad={(e) => {
            console.log("Image loaded successfully:", img);
          }}
        />

        <CardContent sx={{ padding: '24px 16px' }}>
          <Typography
            className={classes.font}
            variant="body1"
            sx={{
              color: theme.text,
              lineHeight: 1.6,
              fontSize: '16px',
              fontWeight: 400,
            }}
          >
            {desc}
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
};

export default Blogs;
