import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/CardActionArea';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import { selectNotesCount } from '../redux/notesSlice';
import { selectTaskCounts } from '../redux/todoSlice';

export default function Home() {
  const navigate = useNavigate();
  const notesCount = useSelector(selectNotesCount);
  const taskCounts = useSelector(selectTaskCounts);

  return (
    <Container maxWidth="lg" sx={{ pt: { xs: 6, sm: 10 }, pb: 8 }}>
      {/* Hero */}
      <Box className="fade-in-up" sx={{ textAlign: 'center', mb: { xs: 6, sm: 9 } }}>
        <Box className="bloom-open" sx={{ fontSize: 52, mb: 1 }} aria-hidden="true">
          🌸
        </Box>
        <Typography
          component="h1"
          className="font-display"
          sx={{
            fontSize: { xs: 44, sm: 64 },
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: 0.2,
            mb: 2,
          }}
        >
          Bloom Notes
        </Typography>
        <Typography
          color="text.secondary"
          sx={{ fontSize: { xs: 17, sm: 20 }, maxWidth: 560, mx: 'auto' }}
        >
          Organize your thoughts, capture ideas, and accomplish your goals.
        </Typography>
      </Box>

      {/* Cards */}
      <Grid container spacing={3} justifyContent="center">
        <Grid size={{ xs: 12, sm: 6 }}>
          <Paper
            elevation={0}
            sx={{
              borderRadius: 6,
              border: '1px solid',
              borderColor: 'divider',
              overflow: 'hidden',
              bgcolor: 'background.paper',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              '&:hover': {
                transform: 'translateY(-6px)',
                boxShadow: (t) =>
                  t.palette.mode === 'light'
                    ? '0 24px 48px -20px rgba(217,140,174,0.45)'
                    : '0 24px 48px -20px rgba(0,0,0,0.55)',
              },
            }}
          >
            <Card onClick={() => navigate('/notes')} sx={{ p: { xs: 3.5, sm: 5 } }}>
              <Box sx={{ fontSize: 46, mb: 1.5 }} aria-hidden="true">🌸</Box>
              <Typography className="font-display" sx={{ fontSize: 30, fontWeight: 700, mb: 1 }}>
                Notes
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 2 }}>
                Jot down ideas, memories, and everything in between.
              </Typography>
              <Chip
                size="small"
                label={`${notesCount} ${notesCount === 1 ? 'note' : 'notes'} saved`}
                color="primary"
                variant="outlined"
              />
            </Card>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Paper
            elevation={0}
            sx={{
              borderRadius: 6,
              border: '1px solid',
              borderColor: 'divider',
              overflow: 'hidden',
              bgcolor: 'background.paper',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              '&:hover': {
                transform: 'translateY(-6px)',
                boxShadow: (t) =>
                  t.palette.mode === 'light'
                    ? '0 24px 48px -20px rgba(156,175,136,0.45)'
                    : '0 24px 48px -20px rgba(0,0,0,0.55)',
              },
            }}
          >
            <Card onClick={() => navigate('/todo')} sx={{ p: { xs: 3.5, sm: 5 } }}>
              <Box sx={{ fontSize: 46, mb: 1.5 }} aria-hidden="true">✔️</Box>
              <Typography className="font-display" sx={{ fontSize: 30, fontWeight: 700, mb: 1 }}>
                To Do List
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 2 }}>
                Plan your day and watch your goals bloom, one task at a time.
              </Typography>
              <Chip
                size="small"
                label={`${taskCounts.pending} pending · ${taskCounts.completed} done`}
                color="secondary"
                variant="outlined"
              />
            </Card>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
