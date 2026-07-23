import { createTheme } from '@mui/material/styles';

const shape = { borderRadius: 18 };

const typography = {
  fontFamily: '"Quicksand", "Segoe UI", sans-serif',
  h1: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 600 },
  h2: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 600 },
  h3: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 600 },
  h4: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 600 },
  h5: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 600 },
  h6: { fontFamily: '"Quicksand", sans-serif', fontWeight: 700 },
  button: { fontFamily: '"Quicksand", sans-serif', fontWeight: 700, textTransform: 'none' },
};

const componentOverrides = (mode) => ({
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: 999,
        paddingLeft: 20,
        paddingRight: 20,
        boxShadow: 'none',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: mode === 'light'
            ? '0 10px 24px -8px rgba(248,200,220,0.7)'
            : '0 10px 24px -8px rgba(122,59,87,0.6)',
        },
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
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: 22,
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: { borderRadius: 999, fontWeight: 700 },
    },
  },
  MuiDialog: {
    styleOverrides: {
      paper: { borderRadius: 24 },
    },
  },
  MuiTextField: {
    defaultProps: { variant: 'outlined' },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: { borderRadius: 14 },
    },
  },
  MuiAppBar: {
    styleOverrides: {
      root: { boxShadow: 'none' },
    },
  },
});

export const getMuiTheme = (mode) =>
  createTheme({
    shape,
    typography,
    palette: mode === 'light'
      ? {
          mode: 'light',
          primary: { main: '#D98CAE', contrastText: '#4A3B3B' },
          secondary: { main: '#9CAF88', contrastText: '#2E3A26' },
          background: { default: '#FFF8F0', paper: '#FFFFFF' },
          text: { primary: '#4A3B3B', secondary: '#8A7268' },
          error: { main: '#C97064' },
          warning: { main: '#D4AF37' },
          info: { main: '#D8CFE8' },
          success: { main: '#9CAF88' },
          divider: 'rgba(154,120,120,0.16)',
        }
      : {
          mode: 'dark',
          primary: { main: '#E8A9C4', contrastText: '#2B1710' },
          secondary: { main: '#A9C09A', contrastText: '#1C2417' },
          background: { default: '#241814', paper: '#2E1F1A' },
          text: { primary: '#F5E9DD', secondary: '#CBB6A8' },
          error: { main: '#E39385' },
          warning: { main: '#C9A227' },
          info: { main: '#A99BC9' },
          success: { main: '#7C9070' },
          divider: 'rgba(245,233,221,0.12)',
        },
    components: componentOverrides(mode),
  });
