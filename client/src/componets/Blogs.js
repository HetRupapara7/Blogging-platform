import React, { useEffect, useState } from "react";
import axios from "axios";
import Blog from "./Blog";
import config from "../config";
import placeholderImg from "../placeholder.jpg";
import { Typography } from "@mui/material";
import { useStyles } from "./utils";
import { useSelector } from "react-redux";
import { lightTheme, darkTheme } from "../utils/theme";

const Blogs = () => {
  const classes = useStyles();
  const [blogs, setBlogs] = useState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const isDark = useSelector((state) => state.theme.isDarkmode);
  const theme = isDark ? darkTheme : lightTheme;

  const sendRequest = async () => {
    try {
      const res = await axios.get(`${config.BASE_URL}/api/blogs`);
      return res.data;
    } catch (err) {
      console.log("Error:", err);
      throw err;
    }
  };

  useEffect(() => {
    setLoading(true);
    sendRequest()
      .then((data) => {
        setBlogs(data.blogs);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh',
        background: theme.gradient,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column'
      }}>
        <div style={{
          background: theme.backdrop,
          padding: '40px',
          borderRadius: '16px',
          boxShadow: theme.shadow,
          textAlign: 'center'
        }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: `4px solid ${theme.border}`,
            borderTop: `4px solid transparent`,
            background: `conic-gradient(from 0deg, ${theme.gradientPrimary}, ${theme.gradientSecondary})`,
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }}></div>
          <Typography variant="h6" className={classes.font} sx={{ 
            background: isDark ? theme.gradientPrimary : theme.gradientPrimary,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 600 
          }}>
            Loading blogs...
          </Typography>
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        minHeight: '100vh',
        background: theme.gradient,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          background: theme.backdrop,
          padding: '40px',
          borderRadius: '16px',
          boxShadow: theme.shadow,
          textAlign: 'center',
          maxWidth: '400px'
        }}>
          <Typography variant="h6" className={classes.font} sx={{ color: '#f44336', fontWeight: 600, marginBottom: 2 }}>
            Error Loading Blogs
          </Typography>
          <Typography variant="body1" className={classes.font} sx={{ color: theme.textSof }}>
            {error}
          </Typography>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh',
      background: theme.gradient,
      padding: '20px 0'
    }}>
      {blogs && blogs.length > 0 ? (
        blogs.map((blog, index) => {
          // Check if blog has valid data
          if (!blog._id || !blog.user) {
            console.warn("Invalid blog data:", blog);
            return null;
          }
          
          return (
            <Blog
              key={blog._id}
              id={blog._id}
              isUser={localStorage.getItem("userId") === blog.user._id}
              title={blog.title || "Untitled"}
              desc={blog.desc || "No description"}
              img={blog.img || placeholderImg}
              user={blog.user.name || "Unknown User"}
              date={blog.date ? new Date(blog.date).toLocaleDateString() : "No date"}
            />
          );
        })
      ) : (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
          flexDirection: 'column'
        }}>
          <div style={{
            background: theme.backdrop,
            padding: '40px',
            borderRadius: '16px',
            boxShadow: theme.shadow,
            textAlign: 'center',
            maxWidth: '400px'
          }}>
            <Typography variant="h5" className={classes.font} sx={{ 
              background: isDark ? theme.gradientPrimary : theme.gradientPrimary,
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 600, 
              marginBottom: 2 
            }}>
              No Blogs Found
            </Typography>
            <Typography variant="body1" className={classes.font} sx={{ color: theme.textSof }}>
              Be the first to create a blog post!
            </Typography>
          </div>
        </div>
      )}
    </div>
  );
};

export default Blogs;
