import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#3a31d8',
      light: '#3f39fb',
      dark: '#2a24a8',
    },
    secondary: {
      main: '#573e92',
    },
    background: {
      default: '#15161a',
      paper: '#1c1d23',
    },
    text: {
      primary: '#ebe9fc',
      secondary: 'rgba(235, 233, 252, 0.55)',
    },
    divider: 'rgba(235, 233, 252, 0.08)',
  },
  typography: {
    fontFamily: "'DM Mono', monospace",
    fontSize: 14,
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontFamily: "'Syne', sans-serif",
          fontWeight: 600,
          letterSpacing: '0.02em',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            fontFamily: "'DM Mono', monospace",
            fontSize: '14px',
            '& fieldset': {
              borderColor: 'rgba(235, 233, 252, 0.12)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(235, 233, 252, 0.25)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#3f39fb',
            },
          },
        },
      },
    },
  },
})

export default theme
