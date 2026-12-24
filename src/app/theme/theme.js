import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',

    primary: {
      main: '#173D2B',
      dark: '#102C1F',
      light: '#315C43',
      contrastText: '#FFFFFF',
    },

    secondary: {
      main: '#C5A253',
      dark: '#A8873D',
      light: '#DCC58F',
      contrastText: '#17251B',
    },

    background: {
      default: '#F8F6F0',
      paper: '#FFFFFF',
    },

    text: {
      primary: '#1D2B22',
      secondary: '#68746B',
    },

    divider: '#E8E2D5',

    success: {
      main: '#3D7953',
    },

    error: {
      main: '#B94A48',
    },
  },

  typography: {
    fontFamily: '"Inter", "Arial", sans-serif',

    h1: {
      fontFamily: 'Georgia, serif',
      fontWeight: 500,
      letterSpacing: '-1.5px',
    },

    h2: {
      fontFamily: 'Georgia, serif',
      fontWeight: 500,
      letterSpacing: '-1px',
    },

    h3: {
      fontFamily: 'Georgia, serif',
      fontWeight: 500,
    },

    h4: {
      fontFamily: 'Georgia, serif',
      fontWeight: 500,
    },

    h5: {
      fontFamily: 'Georgia, serif',
      fontWeight: 500,
    },

    h6: {
      fontFamily: 'Georgia, serif',
      fontWeight: 500,
    },

    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 10,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          padding: '11px 24px',
          boxShadow: 'none',
        },

        containedSecondary: {
          '&:hover': {
            backgroundColor: '#A8873D',
            boxShadow: 'none',
          },
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          boxShadow: '0 4px 20px rgba(23, 61, 43, 0.06)',
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        size: 'small',
      },
    },
  },
});

export default theme;
