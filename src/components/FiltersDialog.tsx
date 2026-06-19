import {
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useEffect, useState } from 'react'
import type { EmployeeFilters, EmployeeRole } from '../types/employee'

type FiltersDialogProps = {
  open: boolean
  filters: EmployeeFilters
  departments: string[]
  roles: EmployeeRole[]
  onApply: (filters: EmployeeFilters) => void
  onClose: () => void
}

export function FiltersDialog({
  open,
  filters,
  departments,
  roles,
  onApply,
  onClose,
}: FiltersDialogProps) {
  const [draft, setDraft] = useState<EmployeeFilters>(filters)

  useEffect(() => {
    if (open) {
      setDraft(filters)
    }
  }, [filters, open])

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        <Box>
          <Typography variant="h5" component="span" fontWeight={800}>
            Filters
          </Typography>
          <Typography display="block" color="text.secondary" fontSize={14} mt={0.5}>
            Search every visible column or narrow the grid by department.
          </Typography>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2.5} pt={1}>
          <TextField
            label="Search across all columns"
            placeholder="Name, email, role, department..."
            value={draft.search}
            onChange={(event) => setDraft((current) => ({ ...current, search: event.target.value }))}
            fullWidth
          />
          <Autocomplete
            multiple
            options={departments}
            value={draft.departments}
            onChange={(_, value) => setDraft((current) => ({ ...current, departments: value }))}
            renderInput={(params) => (
              <TextField {...params} label="Department" placeholder="Choose departments" />
            )}
          />
          <FormControl fullWidth>
            <InputLabel id="role-filter-label">Role</InputLabel>
            <Select
              labelId="role-filter-label"
              label="Role"
              value={draft.role}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  role: event.target.value as EmployeeRole | '',
                }))
              }
            >
              <MenuItem value="">All roles</MenuItem>
              {roles.map((role) => (
                <MenuItem key={role} value={role}>
                  {role}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={() => setDraft({ search: '', departments: [], role: '' })}
          color="inherit"
          disabled={!draft.search && draft.departments.length === 0 && !draft.role}
        >
          Clear
        </Button>
        <Button variant="contained" onClick={() => onApply(draft)}>
          Apply filters
        </Button>
      </DialogActions>
    </Dialog>
  )
}
