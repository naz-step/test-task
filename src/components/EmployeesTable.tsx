import { Alert, Box, Button, Chip, Divider, Paper, Stack, Typography } from '@mui/material'
import {
  DataGrid,
  type GridColDef,
  type GridFilterModel,
  type GridPaginationModel,
  type GridSortModel,
} from '@mui/x-data-grid'
import { useMemo, useState } from 'react'
import { FilterIcon } from '../assets/icons/AppIcons'
import type { Employee, EmployeeFilters, EmployeeRole } from '../types/employee'
import { ActiveFilters } from './ActiveFilters'
import { FiltersDialog } from './FiltersDialog'

const pageSizeOptions = [10, 20, 30]

type EmployeesTableProps = {
  rows: Employee[]
  rowCount: number
  roleOptions: EmployeeRole[]
  departmentOptions: string[]
  filters: EmployeeFilters
  error: string | null
  isLoading: boolean
  paginationModel: GridPaginationModel
  sortModel: GridSortModel
  filterModel: GridFilterModel
  onPaginationModelChange: (model: GridPaginationModel) => void
  onSortModelChange: (model: GridSortModel) => void
  onFilterModelChange: (model: GridFilterModel) => void
  onApplyFilters: (filters: EmployeeFilters) => void
  onResetFilters: () => void
}

export function EmployeesTable({
  rows,
  rowCount,
  roleOptions,
  departmentOptions,
  filters,
  error,
  isLoading,
  paginationModel,
  sortModel,
  filterModel,
  onPaginationModelChange,
  onSortModelChange,
  onFilterModelChange,
  onApplyFilters,
  onResetFilters,
}: EmployeesTableProps) {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)

  const columns = useMemo<GridColDef<Employee>[]>(
    () => [
      {
        field: 'id',
        headerName: 'ID',
        width: 88,
        filterable: false,
        sortable: false,
      },
      {
        field: 'fullName',
        headerName: 'First / last name',
        flex: 1.1,
        minWidth: 190,
        filterable: false,
        sortable: false,
        valueGetter: ({ row }) => `${row.firstName} ${row.lastName}`,
      },
      {
        field: 'email',
        headerName: 'Email',
        flex: 1.25,
        minWidth: 230,
        filterable: false,
        sortable: false,
      },
      {
        field: 'role',
        headerName: 'Role',
        flex: 0.9,
        minWidth: 170,
        type: 'singleSelect',
        valueOptions: roleOptions,
        sortable: true,
        filterable: true,
        renderCell: ({ value }) => (
          <Chip
            label={value}
            color="primary"
            size="small"
            variant="outlined"
            sx={{ fontWeight: 700 }}
          />
        ),
      },
      {
        field: 'department',
        headerName: 'Department',
        flex: 0.95,
        minWidth: 175,
        filterable: false,
        sortable: true,
      },
    ],
    [roleOptions],
  )

  const handleApplyFilters = (nextFilters: EmployeeFilters) => {
    onApplyFilters(nextFilters)
    setIsFiltersOpen(false)
  }

  return (
    <>
      <Paper className="table-panel" elevation={0}>
        <Stack spacing={2}>
          <Stack
            direction={{ xs: 'column', lg: 'row' }}
            spacing={1.5}
            alignItems={{ xs: 'stretch', lg: 'center' }}
            justifyContent="space-between"
          >
            <Box>
              <Typography variant="h6" component="h2">
                Employee records
              </Typography>
              <Typography color="text.secondary" fontSize={14}>
                Filters, sorting, and pagination are requested from the mock server through Axios.
              </Typography>
            </Box>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.25}
              alignItems={{ xs: 'stretch', sm: 'center' }}
              justifyContent="flex-end"
            >
              <ActiveFilters filters={filters} onReset={onResetFilters} />
              <Button
                variant="contained"
                startIcon={<FilterIcon />}
                onClick={() => setIsFiltersOpen(true)}
              >
                Filters
              </Button>
            </Stack>
          </Stack>

          <Divider />

          {error ? <Alert severity="error">{error}</Alert> : null}

          <Box className="data-grid-wrap">
            <DataGrid
              rows={rows}
              columns={columns}
              rowCount={rowCount}
              loading={isLoading}
              paginationMode="server"
              sortingMode="server"
              filterMode="server"
              paginationModel={paginationModel}
              onPaginationModelChange={onPaginationModelChange}
              pageSizeOptions={pageSizeOptions}
              sortModel={sortModel}
              onSortModelChange={onSortModelChange}
              filterModel={filterModel}
              onFilterModelChange={onFilterModelChange}
              disableRowSelectionOnClick
              autoHeight
              sx={{
                border: 0,
                '& .MuiDataGrid-columnHeaders': {
                  backgroundColor: 'rgba(15, 23, 42, 0.04)',
                  borderRadius: 1,
                },
                '& .MuiDataGrid-columnHeaderTitle': {
                  fontWeight: 800,
                },
                '& .MuiDataGrid-cell': {
                  borderColor: 'divider',
                },
                '& .MuiDataGrid-row:hover': {
                  backgroundColor: 'rgba(14, 116, 144, 0.06)',
                },
              }}
            />
          </Box>
        </Stack>
      </Paper>

      <FiltersDialog
        open={isFiltersOpen}
        filters={filters}
        departments={departmentOptions}
        roles={roleOptions}
        onApply={handleApplyFilters}
        onClose={() => setIsFiltersOpen(false)}
      />
    </>
  )
}
