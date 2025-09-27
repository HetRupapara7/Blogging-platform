import React from "react";
import axios from "axios";
import config from "../config";

const DeleteButton = ({ blogId, onDelete }) => {
  const handleDelete = async () => {
    // Check if blogId is valid
    if (!blogId || blogId === 'undefined') {
      console.error("Invalid blog ID:", blogId);
      return;
    }

    try {
      // Send a delete request to your backend
      const response = await axios.delete(`${config.BASE_URL}/api/blogs/${blogId}`);
      console.log("Blog deleted successfully:", response.data);
      // Call the onDelete callback to update the UI
      onDelete();
    } catch (error) {
      console.error("Error deleting blog:", error);
      if (error.response?.status === 404) {
        alert("Blog not found. It may have already been deleted.");
      } else if (error.response?.status === 400) {
        alert("Invalid blog ID.");
      } else {
        alert("Error deleting blog. Please try again.");
      }
    }
  };

  return (
    <button 
      onClick={handleDelete}
      style={{
        background: 'linear-gradient(45deg, #f44336, #ff5722)',
        color: 'white',
        border: 'none',
        padding: '12px 24px',
        borderRadius: '12px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 15px rgba(244, 67, 54, 0.3)',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 6px 20px rgba(244, 67, 54, 0.4)',
        },
        '&:active': {
          transform: 'translateY(0)',
        },
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'translateY(-2px)';
        e.target.style.boxShadow = '0 6px 20px rgba(244, 67, 54, 0.4)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateY(0)';
        e.target.style.boxShadow = '0 4px 15px rgba(244, 67, 54, 0.3)';
      }}
    >
      Delete Blog
    </button>
  );
};

export default DeleteButton;
