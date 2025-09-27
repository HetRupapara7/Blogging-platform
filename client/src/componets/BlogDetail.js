import { Button, InputLabel, TextField, Typography } from "@mui/material";
import { Box } from "@mui/system";
import axios from "axios";
import React, { useEffect, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import config from "../config";
import { useSelector } from "react-redux";
import { lightTheme, darkTheme } from "../utils/theme";

const labelStyles = { mb: 1, mt: 2, fontSize: "24px", fontWeight: "bold" };

const BlogDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isDark = useSelector((state) => state.theme.isDarkmode);
  const theme = isDark ? darkTheme : lightTheme;

  const [inputs, setInputs] = useState({ title: "", description: "" });
  const [blog, setBlog] = useState(null);

  const handleChange = (e) => {
    setInputs((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const fetchDetails = useCallback(async () => {
    try {
      const res = await axios.get(`${config.BASE_URL}/api/blogs/${id}`);
      const data = res.data;

      // ✅ Use correct field from backend (handle desc vs description)
      const fetchedDesc = data.blog.description || data.blog.desc || "";

      setBlog(data.blog);
      setInputs({
        title: data.blog.title || "",
        description: fetchedDesc,
      });
    } catch (err) {
      console.error("Failed to fetch blog details:", err);
    }
  }, [id]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  const sendRequest = async () => {
    try {
      // ✅ Make sure backend receives correct key
      const res = await axios.put(`${config.BASE_URL}/api/blogs/update/${id}`, {
        title: inputs.title,
        desc: inputs.description, // send as `desc` since backend expects this
      });
      return res.data;
    } catch (err) {
      console.error("Failed to update blog:", err);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendRequest().then((data) => {
      console.log("Blog updated:", data);
      navigate("/myBlogs/");
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.gradient,
        padding: "20px",
      }}
    >
      {blog ? (
        <form onSubmit={handleSubmit}>
          <Box
            border={3}
            borderColor={theme.primary}
            borderRadius={10}
            boxShadow={theme.shadow}
            padding={3}
            margin={"auto"}
            marginTop={3}
            display="flex"
            flexDirection={"column"}
            width={"80%"}
            sx={{
              background: theme.backdrop,
              color: theme.text,
            }}
          >
            <Typography
              fontWeight={"bold"}
              padding={3}
              color={theme.text}
              variant="h2"
              textAlign={"center"}
              sx={{
                background: isDark ? theme.gradientPrimary : "none",
                backgroundClip: isDark ? "text" : "unset",
                WebkitBackgroundClip: isDark ? "text" : "unset",
                WebkitTextFillColor: isDark ? "transparent" : "unset",
              }}
            >
              Update Blog
            </Typography>

            {/* Title */}
            <InputLabel sx={{ ...labelStyles, color: theme.primary }}>
              Title
            </InputLabel>
            <TextField
              name="title"
              onChange={handleChange}
              value={inputs.title}
              margin="normal"
              variant="outlined"
              required
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: theme.border,
                  },
                  "&:hover fieldset": {
                    borderColor: theme.primary,
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: theme.primary,
                  },
                },
                "& .MuiInputBase-input": {
                  color: theme.text,
                },
              }}
            />

            {/* Description */}
            <InputLabel sx={{ ...labelStyles, color: theme.primary }}>
              Description
            </InputLabel>
            <TextField
              name="description"
              onChange={handleChange}
              value={inputs.description}
              margin="normal"
              variant="outlined"
              multiline
              rows={4}
              required
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: theme.border,
                  },
                  "&:hover fieldset": {
                    borderColor: theme.primary,
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: theme.primary,
                  },
                },
                "& .MuiInputBase-input": {
                  color: theme.text,
                },
              }}
            />

            {/* Submit */}
            <Button
              sx={{
                mt: 2,
                borderRadius: 4,
                background: theme.gradientPrimary,
                "&:hover": {
                  background: theme.gradientSecondary,
                },
              }}
              variant="contained"
              color="warning"
              type="submit"
            >
              Submit
            </Button>
          </Box>
        </form>
      ) : (
        <Typography
          textAlign="center"
          mt={5}
          variant="h5"
          sx={{ color: theme.text }}
        >
          Loading blog details...
        </Typography>
      )}
    </div>
  );
};

export default BlogDetail;
