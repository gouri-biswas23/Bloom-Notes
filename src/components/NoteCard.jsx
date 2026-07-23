import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import { formatDate } from '../utils/dateUtils';

export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <Card
      className="fade-in-up"
      elevation={0}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        backdropFilter: 'blur(6px)',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: (t) =>
            t.palette.mode === 'light'
              ? '0 16px 32px -12px rgba(217,140,174,0.35)'
              : '0 16px 32px -12px rgba(0,0,0,0.5)',
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Typography
          className="font-display"
          sx={{ fontSize: 22, fontWeight: 700, mb: 0.75, wordBreak: 'break-word' }}
        >
          {note.title}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            display: '-webkit-box',
            WebkitLineClamp: 6,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {note.description || 'No description yet.'}
        </Typography>
      </CardContent>
      <Box sx={{ px: 2, pb: 0.5 }}>
        <Typography variant="caption" color="text.secondary" component="div">
          Created {formatDate(note.createdAt)}
        </Typography>
        {note.updatedAt !== note.createdAt && (
          <Typography variant="caption" color="text.secondary" component="div">
            Updated {formatDate(note.updatedAt)}
          </Typography>
        )}
      </Box>
      <CardActions sx={{ px: 1.5, pb: 1.5, justifyContent: 'flex-end' }}>
        <Tooltip title="Edit note">
          <IconButton size="small" color="secondary" onClick={() => onEdit(note)} aria-label="Edit note">
            <EditRoundedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete note">
          <IconButton size="small" color="error" onClick={() => onDelete(note)} aria-label="Delete note">
            <DeleteRoundedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  );
}
