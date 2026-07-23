import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ToggleButton from '@mui/material/ToggleButton';
import Fab from '@mui/material/Fab';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';

import NoteCard from '../components/NoteCard';
import NoteFormDialog from '../components/NoteFormDialog';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import {
  addNote,
  updateNote,
  deleteNote,
  setSearchTerm,
  setSortBy,
  selectVisibleNotes,
} from '../redux/notesSlice';

export default function Notes() {
  const dispatch = useDispatch();
  const notes = useSelector(selectVisibleNotes);
  const searchTerm = useSelector((s) => s.notes.searchTerm);
  const sortBy = useSelector((s) => s.notes.sortBy);
  const totalNotes = useSelector((s) => s.notes.items.length);

  const [formOpen, setFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [noteToDelete, setNoteToDelete] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });

  const openAddForm = () => {
    setEditingNote(null);
    setFormOpen(true);
  };

  const openEditForm = (note) => {
    setEditingNote(note);
    setFormOpen(true);
  };

  const handleSubmit = (form) => {
    if (editingNote) {
      dispatch(updateNote({ id: editingNote.id, ...form }));
      setSnackbar({ open: true, message: 'Note updated ✨' });
    } else {
      dispatch(addNote(form));
      setSnackbar({ open: true, message: 'Note added ✨' });
    }
    setFormOpen(false);
  };

  const confirmDelete = () => {
    dispatch(deleteNote(noteToDelete.id));
    setSnackbar({ open: true, message: 'Note deleted' });
    setNoteToDelete(null);
  };

  return (
    <Container maxWidth="lg" sx={{ pt: { xs: 4, sm: 6 }, pb: 10 }}>
      <Box sx={{ mb: 4 }}>
        <Typography className="font-display" sx={{ fontSize: { xs: 34, sm: 42 }, fontWeight: 700 }}>
          Notes
        </Typography>
        <Typography color="text.secondary">
          {totalNotes} {totalNotes === 1 ? 'note' : 'notes'} in your garden of ideas.
        </Typography>
      </Box>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 4 }} alignItems={{ sm: 'center' }}>
        <TextField
          placeholder="Search notes by title or content..."
          value={searchTerm}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          fullWidth
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
        <ToggleButtonGroup
          exclusive
          value={sortBy}
          onChange={(e, val) => val && dispatch(setSortBy(val))}
          size="small"
          color="primary"
          sx={{ flexShrink: 0 }}
        >
          <ToggleButton value="newest">Newest</ToggleButton>
          <ToggleButton value="oldest">Oldest</ToggleButton>
          <ToggleButton value="alphabetical">A–Z</ToggleButton>
        </ToggleButtonGroup>
      </Stack>

      {notes.length === 0 ? (
        totalNotes === 0 ? (
          <EmptyState
            icon="🌷"
            title="No Notes Yet"
            subtitle="Your first idea is one click away. Start your garden of notes."
            actionLabel="Add Your First Note"
            onAction={openAddForm}
          />
        ) : (
          <EmptyState icon="🔍" title="No matches" subtitle="Try a different search term." />
        )
      ) : (
        <Grid container spacing={3}>
          {notes.map((note) => (
            <Grid key={note.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <NoteCard note={note} onEdit={openEditForm} onDelete={setNoteToDelete} />
            </Grid>
          ))}
        </Grid>
      )}

      <Fab
        color="primary"
        aria-label="Add note"
        onClick={openAddForm}
        sx={{ position: 'fixed', bottom: { xs: 24, sm: 32 }, right: { xs: 24, sm: 32 } }}
      >
        <AddRoundedIcon />
      </Fab>

      <NoteFormDialog
        open={formOpen}
        initialData={editingNote}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={!!noteToDelete}
        title="Delete this note?"
        message={`"${noteToDelete?.title}" will be removed for good.`}
        onConfirm={confirmDelete}
        onCancel={() => setNoteToDelete(null)}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={2500}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" sx={{ borderRadius: 3 }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
