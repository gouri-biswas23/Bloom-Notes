import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Checkbox from '@mui/material/Checkbox';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import EventRoundedIcon from '@mui/icons-material/EventRounded';
import { formatDateShort, formatDate, isOverdue } from '../utils/dateUtils';

const priorityColor = {
  High: 'error',
  Medium: 'warning',
  Low: 'success',
};

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const overdue = !task.completed && isOverdue(task.dueDate);

  return (
    <Card
      className="fade-in-up"
      elevation={0}
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 1,
        p: 1.5,
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: overdue ? 'error.main' : 'divider',
        opacity: task.completed ? 0.62 : 1,
        transition: 'opacity 0.4s ease, transform 0.3s ease, box-shadow 0.3s ease',
        '&:hover': {
          transform: task.completed ? 'none' : 'translateY(-3px)',
          boxShadow: (t) =>
            task.completed
              ? 'none'
              : t.palette.mode === 'light'
              ? '0 14px 28px -12px rgba(217,140,174,0.32)'
              : '0 14px 28px -12px rgba(0,0,0,0.5)',
        },
      }}
    >
      <Checkbox
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        color="secondary"
        sx={{ mt: 0.25 }}
        inputProps={{ 'aria-label': task.completed ? 'Mark task incomplete' : 'Mark task complete' }}
      />
      <CardContent sx={{ flexGrow: 1, p: '0 !important' }}>
        <Stack direction="row" alignItems="center" flexWrap="wrap" gap={1} sx={{ mb: 0.5 }}>
          <Typography
            sx={{
              fontWeight: 700,
              textDecoration: task.completed ? 'line-through' : 'none',
              wordBreak: 'break-word',
            }}
          >
            {task.title}
          </Typography>
          <Chip size="small" label={task.priority} color={priorityColor[task.priority]} variant="outlined" />
        </Stack>

        {task.description && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 0.75, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}
          >
            {task.description}
          </Typography>
        )}

        <Stack direction="row" alignItems="center" flexWrap="wrap" gap={1.5}>
          {task.dueDate && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <EventRoundedIcon sx={{ fontSize: 15, color: overdue ? 'error.main' : 'text.secondary' }} />
              <Typography variant="caption" color={overdue ? 'error.main' : 'text.secondary'} sx={{ fontWeight: overdue ? 700 : 400 }}>
                {formatDateShort(task.dueDate)}{overdue ? ' · Overdue' : ''}
              </Typography>
            </Box>
          )}
          <Typography variant="caption" color="text.secondary">
            Created {formatDate(task.createdAt)}
          </Typography>
        </Stack>
      </CardContent>

      <CardActions sx={{ p: 0, flexDirection: 'column', gap: 0.25 }}>
        {task.completed ? (
          <Tooltip title="Mark incomplete">
            <IconButton size="small" color="secondary" onClick={() => onToggle(task.id)} aria-label="Undo complete">
              <ReplayRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        ) : (
          <Tooltip title="Edit task">
            <IconButton size="small" color="secondary" onClick={() => onEdit(task)} aria-label="Edit task">
              <EditRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}
        <Tooltip title="Delete task">
          <IconButton size="small" color="error" onClick={() => onDelete(task)} aria-label="Delete task">
            <DeleteRoundedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  );
}
