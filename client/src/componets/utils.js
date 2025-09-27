import { makeStyles } from "@mui/styles";

export const useStyles = makeStyles((theme) => ({
  font: {
    fontFamily: "'Poppins', 'Roboto', sans-serif !important",
    fontWeight: 400,
  },
  container: {
    minHeight: '100vh',
    backgroundColor: '#f8f9fa',
    padding: '20px',
  },
  card: {
    borderRadius: '16px !important',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1) !important',
    transition: 'all 0.3s ease-in-out !important',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15) !important',
    },
  },
  button: {
    borderRadius: '12px !important',
    textTransform: 'none !important',
    fontWeight: 600,
    padding: '12px 24px !important',
    transition: 'all 0.3s ease !important',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.2) !important',
    },
  },
  input: {
    '& .MuiOutlinedInput-root': {
      borderRadius: '12px',
      '&:hover .MuiOutlinedInput-notchedOutline': {
        borderColor: '#1976d2',
      },
      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
        borderColor: '#1976d2',
        borderWidth: '2px',
      },
    },
  },
  gradientText: {
    background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontWeight: 700,
  },
}));