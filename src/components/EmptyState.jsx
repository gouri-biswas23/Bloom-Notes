import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

export default function EmptyState({ title, subtitle, actionLabel, onAction, icon = '🌷' }) {
  return (
    <Box
      className="fade-in-up"
      sx={{
        textAlign: 'center',
        py: { xs: 6, sm: 9 },
        px: 3,
      }}
    >
      <Box
        className="petal-drift-slow"
        sx={{
          fontSize: 64,
          mb: 1,
          display: 'inline-block',
        }}
        aria-hidden="true"
      >
        {icon}
      </Box>
      <Typography className="font-display" sx={{ fontSize: 30, fontWeight: 700, mb: 0.5 }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 360, mx: 'auto', mb: 3 }}>
          {subtitle}
        </Typography>
      )}
      {actionLabel && onAction && (
        <Button variant="contained" color="primary" onClick={onAction} sx={{ mt: 1 }}>
          {actionLabel}
        </Button>
      )}
    </Box>
  );
}
