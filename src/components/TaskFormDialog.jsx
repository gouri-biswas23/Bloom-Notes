import { useEffect, useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';

const emptyForm = { title: '', description: '', dueDate: '', priority: 'Medium' };

export default function TaskFormDialog({ open, initialData, onClose, onSubmit }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setForm(
        initialData
          ? {
              title: initialData.title,
              description: initialData.description,
              dueDate: initialData.dueDate || '',
              priority: initialData.priority,
            }
          : emptyForm
      );
      setError('');
    }
  }, [open, initialData]);

  const handleSubmit = () => {
    if (!form.title.trim()) {
      setError('Give your task a title first.');
      return;
    }
    onSubmit(form);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSubmit();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle className="font-display" sx={{ fontSize: 26, fontWeight: 700 }}>
        {initialData ? 'Edit Task' : 'New Task'}
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2.5} sx={{ mt: 0.5 }} onKeyDown={handleKeyDown}>
          <TextField
            label="Task Title"
            value={form.title}
            onChange={(e) => {
              setForm((f) => ({ ...f, title: e.target.value }));
              if (error) setError('');
            }}
            error={!!error}
            helperText={error || ' '}
            autoFocus
            fullWidth
            required
          />
          <TextField
            label="Description (optional)"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            fullWidth
            multiline
            minRows={3}
            maxRows={8}
          />
          <TextField
            label="Due Date (optional)"
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm((f) => ({ ...f, dueDate: e.target.value }))}
            fullWidth
            InputLabelProps={{ shrink: true }}
          />
          <Stack spacing={1}>
            <Typography variant="body2" color="text.secondary">
              Priority
            </Typography>
            <ToggleButtonGroup
              exclusive
              value={form.priority}
              onChange={(e, val) => val && setForm((f) => ({ ...f, priority: val }))}
              color="primary"
              fullWidth
            >
              <ToggleButton value="Low">Low</ToggleButton>
              <ToggleButton value="Medium">Medium</ToggleButton>
              <ToggleButton value="High">High</ToggleButton>
            </ToggleButtonGroup>
          </Stack>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          {initialData ? 'Save Changes' : 'Add Task'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
