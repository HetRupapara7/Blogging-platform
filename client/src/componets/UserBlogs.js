/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import axios from "axios";
// import DeleteButton from "./DeleteBlogs";
import config from "../config";
import placeholderImg from "../placeholder.jpg";
import { useNavigate } from "react-router-dom";
import ModeEditOutlineIcon from "@mui/icons-material/ModeEditOutline";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { useSelector } from "react-redux";
import { lightTheme, darkTheme } from "../utils/theme";
import { handleImageError } from "../utils/imageUtils";

const UserBlogs = () => {
  const isDark = useSelector((state) => state.theme.isDarkmode);
  const theme = isDark ? darkTheme : lightTheme;
  
  const [user, setUser] = useState();
  const id = localStorage.getItem("userId");

  const sendRequest = async () => {
    try {
      const res = await axios.get(`${config.BASE_URL}/api/blogs/user/${id}`);
      return res.data;
    } catch (err) {
      console.log("Error:", err);
      throw err;
    }
  };

  useEffect(() => {
    if (!id) {
      console.log("No user ID found");
      return;
    }
    sendRequest()
      .then((data) => setUser(data?.user))
      .catch((error) => {
        console.log("Error fetching user blogs:", error);
        if (error.response?.status === 404) {
          console.log("User not found, clearing localStorage");
          localStorage.removeItem("userId");
        }
      });
  }, [id]);

  const handleDelete = (blogId) => {
    // Check if blogId is valid
    if (!blogId || blogId === 'undefined') {
      console.error("Invalid blog ID:", blogId);
      return;
    }

    axios.delete(`${config.BASE_URL}/api/blogs/${blogId}`)
      .then(() => {
        // Refresh the user blogs after deletion
        return sendRequest();
      })
      .then((data) => {
        if (data && data.user) {
          setUser(data.user);
        }
      })
      .catch((error) => {
        console.error("Error in handleDelete:", error);
        if (error.response?.status === 404) {
          alert("Blog not found. It may have already been deleted.");
        } else {
          alert("Error deleting blog. Please try again.");
        }
      });
  };

  const navigate = useNavigate();

  const handleEdit = (blogId) => {
    navigate(`/myBlogs/${blogId}`);
  };

  const handleDeleteClick = (blogId) => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      handleDelete(blogId);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: theme.gradient,
      padding: '20px',
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    }}>
      {/* Header Section */}
      <div style={{
        textAlign: 'center',
        marginBottom: '40px',
        background: theme.backdrop,
        padding: '30px',
        borderRadius: '20px',
        boxShadow: theme.shadow,
        backdropFilter: 'blur(20px)',
        border: `1px solid ${theme.border}`,
      }}>
        <h1 style={{ 
          fontSize: '36px', 
          fontWeight: 700, 
          color: theme.text,
          margin: '0 0 10px 0',
          backgroundImage: isDark ? theme.gradientPrimary : theme.gradientAccent,
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          My Blog Posts
        </h1>
        <p style={{ fontSize: '18px', color: theme.textSof, margin: '0' }}>
          Manage and view all your published blog posts
        </p>
      </div>

      {/* Blogs Grid */}
      {user && user.blogs && user.blogs.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '30px',
          width: '100%',
          maxWidth: '1400px',
          padding: '0 20px',
        }}>
          {user.blogs.map((blog, index) => {
            // Check if blog has valid data
            if (!blog._id || !blog.title) {
              console.warn("Invalid blog data in UserBlogs:", blog);
              return null;
            }
            
            return (
              <div key={blog._id} style={{
                position: 'relative',
                background: theme.backdrop,
                backdropFilter: 'blur(20px)',
                borderRadius: '20px',
                padding: '0',
                marginBottom: '0',
                boxShadow: theme.shadow,
                border: `1px solid ${theme.border}`,
                overflow: 'hidden',
                transition: 'all 0.3s ease-in-out',
              }}>
                {/* Action Buttons */}
                <div style={{
                  position: 'absolute',
                  top: '15px',
                  right: '15px',
                  display: 'flex',
                  gap: '10px',
                  zIndex: 10,
                }}>
                  <button 
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.3s ease',
                      backdropFilter: 'blur(10px)',
                      background: theme.gradientWarm,
                      color: '#fff',
                    }}
                    onClick={() => handleEdit(blog._id)}
                    title="Edit Blog"
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'scale(1.1)';
                      e.target.style.background = theme.gradientSunset;
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'scale(1)';
                      e.target.style.background = theme.gradientWarm;
                    }}
                  >
                    <ModeEditOutlineIcon />
                  </button>
                  <button 
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.3s ease',
                      backdropFilter: 'blur(10px)',
                      background: theme.gradientSecondary,
                      color: '#fff',
                    }}
                    onClick={() => handleDeleteClick(blog._id)}
                    title="Delete Blog"
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'scale(1.1)';
                      e.target.style.background = theme.gradientAccent;
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'scale(1)';
                      e.target.style.background = theme.gradientSecondary;
                    }}
                  >
                    <DeleteForeverIcon />
                  </button>
                </div>

                {/* Blog Image */}
                <div style={{
                  position: 'relative',
                  width: '100%',
                  height: '250px',
                  overflow: 'hidden',
                  borderRadius: '20px 20px 0 0',
                }}>
                  <img
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease',
                      backgroundColor: theme.bgCard,
                    }}
                    src={blog.img || placeholderImg}
                    alt={blog.title}
                    onError={(e) => {
                      handleImageError(e, placeholderImg);
                    }}
                    onLoad={(e) => {
                      console.log("Image loaded successfully:", blog.img);
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'scale(1)';
                    }}
                  />
                </div>

                {/* Blog Content */}
                <div style={{ padding: '25px' }}>
                  <h2 style={{
                    fontSize: '24px',
                    fontWeight: 700,
                    color: theme.text,
                    marginBottom: '15px',
                    lineHeight: 1.3,
                  }}>
                    {blog.title}
                  </h2>
                  <p style={{
                    fontSize: '16px',
                    color: theme.textSof,
                    lineHeight: 1.6,
                    marginBottom: '20px',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}>
                    {blog.desc || "No description available"}
                  </p>
                  
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '20px',
                    paddingTop: '20px',
                    borderTop: `1px solid ${theme.border}`,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        background: theme.gradientPrimary,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 600,
                        fontSize: '16px',
                      }}>
                        {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                      </div>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: theme.primary,
                      }}>
                        {user.name}
                      </span>
                    </div>
                    <span style={{
                      fontSize: '12px',
                      color: theme.textMuted,
                      fontWeight: 500,
                    }}>
                      {blog.date ? new Date(blog.date).toLocaleDateString() : "No date"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        // Empty State
        <div style={{
          textAlign: 'center',
          padding: '60px 20px',
          background: theme.backdrop,
          borderRadius: '20px',
          boxShadow: theme.shadow,
          backdropFilter: 'blur(20px)',
          border: `1px solid ${theme.border}`,
        }}>
          <h2 style={{
            fontSize: '28px',
            fontWeight: 700,
            color: theme.primary,
            marginBottom: '15px',
          }}>
            No Blog Posts Yet
          </h2>
          <p style={{
            fontSize: '16px',
            color: theme.textSof,
            marginBottom: '30px',
          }}>
            You haven't created any blog posts yet. Start sharing your thoughts with the world!
          </p>
          <button 
            style={{
              background: theme.gradientPrimary,
              color: 'white',
              border: 'none',
              padding: '15px 30px',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onClick={() => navigate('/blogs/add')}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.background = theme.gradientSecondary;
              e.target.style.boxShadow = `0 10px 30px ${theme.primary}30`;
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.background = theme.gradientPrimary;
              e.target.style.boxShadow = 'none';
            }}
          >
            Create Your First Blog Post
          </button>
        </div>
      )}
    </div>
  );
};

export default UserBlogs;
