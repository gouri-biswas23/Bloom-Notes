import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ToggleButton from '@mui/material/ToggleButton';
import Fab from '@mui/material/Fab';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Chip from '@mui/material/Chip';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';

import TaskCard from '../components/TaskCard';
import TaskFormDialog from '../components/TaskFormDialog';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import {
  addTask,
  updateTask,
  deleteTask,
  toggleComplete,
  setTaskSearchTerm,
  setTaskFilter,
  selectVisibleTasks,
  selectTaskCounts,
} from '../redux/todoSlice';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
  { value: 'high', label: 'High Priority' },
];

export default function Todo() {
  const dispatch = useDispatch();
  const { pending, completed } = useSelector(selectVisibleTasks);
  const counts = useSelector(selectTaskCounts);
  const searchTerm = useSelector((s) => s.todos.searchTerm);
  const filter = useSelector((s) => s.todos.filter);

  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });

  const openAddForm = () => {
    setEditingTask(null);
    setFormOpen(true);
  };

  const openEditForm = (task) => {
    setEditingTask(task);
    setFormOpen(true);
  };

  const handleSubmit = (form) => {
    if (editingTask) {
      dispatch(updateTask({ id: editingTask.id, ...form }));
      setSnackbar({ open: true, message: 'Task updated ✨' });
    } else {
      dispatch(addTask(form));
      setSnackbar({ open: true, message: 'Task added ✨' });
    }
    setFormOpen(false);
  };

  const handleToggle = (id) => {
    const wasPending = pending.some((t) => t.id === id);
    dispatch(toggleComplete(id));
    setSnackbar({ open: true, message: wasPending ? 'Task completed 🌸' : 'Marked as pending' });
  };

  const confirmDelete = () => {
    dispatch(deleteTask(taskToDelete.id));
    setSnackbar({ open: true, message: 'Task deleted' });
    setTaskToDelete(null);
  };

  const noTasksAtAll = counts.total === 0;
  const nothingVisible = pending.length === 0 && completed.length === 0;

  return (
    <Container maxWidth="md" sx={{ pt: { xs: 4, sm: 6 }, pb: 10 }}>
      <Box sx={{ mb: 4 }}>
        <Typography className="font-display" sx={{ fontSize: { xs: 34, sm: 42 }, fontWeight: 700 }}>
          To Do
        </Typography>
        <Typography color="text.secondary">
          {counts.pending} pending · {counts.completed} completed
        </Typography>
      </Box>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }} alignItems={{ sm: 'center' }}>
        <TextField
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => dispatch(setTaskSearchTerm(e.target.value))}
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
      </Stack>

      <ToggleButtonGroup
        exclusive
        value={filter}
        onChange={(e, val) => val && dispatch(setTaskFilter(val))}
        size="small"
        color="primary"
        sx={{ mb: 4, flexWrap: 'wrap' }}
      >
        {FILTERS.map((f) => (
          <ToggleButton key={f.value} value={f.value}>
            {f.label}
            {f.value === 'high' && counts.high > 0 && (
              <Chip size="small" label={counts.high} sx={{ ml: 1, height: 18 }} />
            )}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      {noTasksAtAll ? (
        <EmptyState
          icon="🌱"
          title="No Tasks Added"
          subtitle="Plant your first task and watch your day take shape."
          actionLabel="Add Your First Task"
          onAction={openAddForm}
        />
      ) : nothingVisible ? (
        <EmptyState icon="🔍" title="Nothing here" subtitle="Try a different search or filter." />
      ) : (
        <Stack spacing={4}>
          {pending.length > 0 && (
            <Stack spacing={1.5}>
              <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1.5 }}>
                Pending
              </Typography>
              <Stack spacing={1.5}>
                {pending.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggle={handleToggle}
                    onEdit={openEditForm}
                    onDelete={setTaskToDelete}
                  />
                ))}
              </Stack>
            </Stack>
          )}

          {completed.length > 0 && filter !== 'high' && (
            <Accordion
              disableGutters
              elevation={0}
              defaultExpanded={filter === 'completed'}
              sx={{
                bgcolor: 'transparent',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: '18px !important',
                '&:before': { display: 'none' },
                overflow: 'hidden',
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreRoundedIcon />}>
                <Typography sx={{ fontWeight: 700 }}>
                  Completed ({completed.length})
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Stack spacing={1.5}>
                  {completed.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onToggle={handleToggle}
                      onEdit={openEditForm}
                      onDelete={setTaskToDelete}
                    />
                  ))}
                </Stack>
              </AccordionDetails>
            </Accordion>
          )}
        </Stack>
      )}

      <Fab
        color="primary"
        aria-label="Add task"
        onClick={openAddForm}
        sx={{ position: 'fixed', bottom: { xs: 24, sm: 32 }, right: { xs: 24, sm: 32 } }}
      >
        <AddRoundedIcon />
      </Fab>

      <TaskFormDialog
        open={formOpen}
        initialData={editingTask}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={!!taskToDelete}
        title="Delete this task?"
        message={`"${taskToDelete?.title}" will be removed for good.`}
        onConfirm={confirmDelete}
        onCancel={() => setTaskToDelete(null)}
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
