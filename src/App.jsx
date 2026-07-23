import { useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';

import { getMuiTheme } from './styles/muiTheme';
import { selectThemeMode } from './redux/themeSlice';
import NavBar from './components/NavBar';
import FloralBackground from './components/FloralBackground';
import Home from './pages/Home';
import Notes from './pages/Notes';
import Todo from './pages/Todo';

export default function App() {
  const mode = useSelector(selectThemeMode);
  const muiTheme = useMemo(() => getMuiTheme(mode), [mode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <FloralBackground />
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <NavBar />
        <Box component="main" sx={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/todo" element={<Todo />} />
          </Routes>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
