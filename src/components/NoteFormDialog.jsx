import { useEffect, useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

const emptyForm = { title: '', description: '' };

export default function NoteFormDialog({ open, initialData, onClose, onSubmit }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setForm(initialData ? { title: initialData.title, description: initialData.description } : emptyForm);
      setError('');
    }
  }, [open, initialData]);

  const handleSubmit = () => {
    if (!form.title.trim()) {
      setError('Give your note a heading first.');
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
        {initialData ? 'Edit Note' : 'New Note'}
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2.5} sx={{ mt: 0.5 }} onKeyDown={handleKeyDown}>
          <TextField
            label="Note Heading"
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
            label="Note Description"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            fullWidth
            multiline
            minRows={4}
            maxRows={10}
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          {initialData ? 'Save Changes' : 'Add Note'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
