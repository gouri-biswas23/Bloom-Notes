import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink, useLocation } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Switch from '@mui/material/Switch';
import Tooltip from '@mui/material/Tooltip';
import Divider from '@mui/material/Divider';
import MenuIcon from '@mui/icons-material/Menu';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import { toggleMode, selectThemeMode } from '../redux/themeSlice';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Notes', path: '/notes' },
  { label: 'To Do', path: '/todo' },
];

export default function NavBar() {
  const dispatch = useDispatch();
  const mode = useSelector(selectThemeMode);
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isDark = mode === 'dark';

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: isDark ? 'rgba(46,31,26,0.72)' : 'rgba(255,248,240,0.72)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid',
          borderColor: 'divider',
          color: 'text.primary',
        }}
      >
        <Toolbar sx={{ maxWidth: 1200, width: '100%', mx: 'auto', px: { xs: 2, sm: 3 } }}>
          <Box
            component={NavLink}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              textDecoration: 'none',
              color: 'inherit',
              flexGrow: 1,
            }}
          >
            <Typography sx={{ fontSize: 22 }}>🌸</Typography>
            <Typography
              className="font-display"
              sx={{ fontSize: 24, fontWeight: 700, letterSpacing: 0.3, color: 'text.primary' }}
            >
              Bloom Notes
            </Typography>
          </Box>

          {/* Desktop nav */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5 }}>
            {NAV_LINKS.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Button
                  key={link.path}
                  component={NavLink}
                  to={link.path}
                  sx={{
                    color: active ? 'primary.main' : 'text.primary',
                    fontWeight: active ? 700 : 500,
                    bgcolor: active ? (isDark ? 'rgba(232,169,196,0.12)' : 'rgba(217,140,174,0.12)') : 'transparent',
                    px: 2,
                  }}
                >
                  {link.label}
                </Button>
              );
            })}
            <Tooltip title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}>
              <Box sx={{ display: 'flex', alignItems: 'center', ml: 1, pl: 1.5, borderLeft: '1px solid', borderColor: 'divider' }}>
                <LightModeRoundedIcon sx={{ fontSize: 18, opacity: isDark ? 0.4 : 1, color: 'warning.main' }} />
                <Switch
                  checked={isDark}
                  onChange={() => dispatch(toggleMode())}
                  color="secondary"
                  inputProps={{ 'aria-label': 'Toggle dark theme' }}
                />
                <DarkModeRoundedIcon sx={{ fontSize: 18, opacity: isDark ? 1 : 0.4, color: 'info.main' }} />
              </Box>
            </Tooltip>
          </Box>

          {/* Mobile hamburger */}
          <IconButton
            sx={{ display: { xs: 'inline-flex', md: 'none' }, color: 'text.primary' }}
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 260, pt: 2 }} role="presentation">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, pb: 1 }}>
            <Typography sx={{ fontSize: 20 }}>🌸</Typography>
            <Typography className="font-display" sx={{ fontSize: 20, fontWeight: 700 }}>
              Bloom Notes
            </Typography>
          </Box>
          <Divider sx={{ mb: 1 }} />
          <List>
            {NAV_LINKS.map((link) => (
              <ListItemButton
                key={link.path}
                component={NavLink}
                to={link.path}
                selected={location.pathname === link.path}
                onClick={() => setDrawerOpen(false)}
              >
                <ListItemText primary={link.label} />
              </ListItemButton>
            ))}
          </List>
          <Divider sx={{ my: 1 }} />
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, py: 1 }}>
            <Typography variant="body2">Dark theme</Typography>
            <Switch checked={isDark} onChange={() => dispatch(toggleMode())} color="secondary" />
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
