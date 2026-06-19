import { Button, Chip, Stack, Typography } from '@mui/material'
import { CloseIcon } from '../assets/icons/AppIcons'
import type { EmployeeFilters } from '../types/employee'

type ActiveFiltersProps = {
  filters: EmployeeFilters
  onReset: () => void
}

export function ActiveFilters({ filters, onReset }: ActiveFiltersProps) {
  const hasFilters =
    Boolean(filters.search) || filters.departments.length > 0 || Boolean(filters.role)

  if (!hasFilters) {
    return (
      <Typography color="text.secondary" fontSize={14}>
        No filters applied
      </Typography>
    )
  }

  return (
    <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" alignItems="center">
      {filters.search ? <Chip label={`Search: ${filters.search}`} size="small" /> : null}
      {filters.departments.map((department) => (
        <Chip
          key={department}
          label={`Department: ${department}`}
          size="small"
          color="success"
          variant="outlined"
        />
      ))}
      {filters.role ? <Chip label={`Role: ${filters.role}`} size="small" color="primary" /> : null}
      <Button size="small" startIcon={<CloseIcon />} onClick={onReset}>
        Reset all
      </Button>
    </Stack>
  )
}
