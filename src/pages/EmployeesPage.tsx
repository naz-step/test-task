import { Box, Container, Stack } from '@mui/material'
import {
  type GridFilterModel,
  type GridPaginationModel,
  type GridSortModel,
} from '@mui/x-data-grid'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { EmployeesMetrics } from '../components/EmployeesMetrics'
import { EmployeesTable } from '../components/EmployeesTable'
import { PageHeader } from '../components/PageHeader'
import { fetchEmployees } from '../services/employeesApi'
import type { Employee, EmployeeFilters, EmployeeRole } from '../types/employee'

const emptyFilters: EmployeeFilters = {
  search: '',
  departments: [],
  role: '',
}

export function EmployeesPage() {
  const [rows, setRows] = useState<Employee[]>([])
  const [rowCount, setRowCount] = useState(0)
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  })
  const [sortModel, setSortModel] = useState<GridSortModel>([])
  const [filters, setFilters] = useState<EmployeeFilters>(emptyFilters)
  const [departmentOptions, setDepartmentOptions] = useState<string[]>([])
  const [roleOptions, setRoleOptions] = useState<EmployeeRole[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const activeSort = sortModel[0]
  const roleFilterModel = useMemo<GridFilterModel>(
    () => ({
      items: filters.role
        ? [{ id: 'role-filter', field: 'role', operator: 'is', value: filters.role }]
        : [],
    }),
    [filters.role],
  )

  const loadEmployees = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetchEmployees({
        page: paginationModel.page,
        pageSize: paginationModel.pageSize,
        search: filters.search,
        departments: filters.departments,
        role: filters.role,
        sortField:
          activeSort?.field === 'role' || activeSort?.field === 'department'
            ? activeSort.field
            : undefined,
        sortDirection: activeSort?.sort ?? undefined,
      })

      setRows(response.rows)
      setRowCount(response.total)
      setDepartmentOptions(response.departments)
      setRoleOptions(response.roles)
    } catch {
      setError('Unable to load employees. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }, [
    activeSort?.field,
    activeSort?.sort,
    filters.departments,
    filters.role,
    filters.search,
    paginationModel.page,
    paginationModel.pageSize,
  ])

  useEffect(() => {
    void loadEmployees()
  }, [loadEmployees])

  const handleApplyFilters = (nextFilters: EmployeeFilters) => {
    setFilters(nextFilters)
    setPaginationModel((current) => ({ ...current, page: 0 }))
  }

  const handleResetFilters = () => {
    setFilters(emptyFilters)
    setPaginationModel((current) => ({ ...current, page: 0 }))
  }

  const handleFilterModelChange = (model: GridFilterModel) => {
    const nextRole = model.items.find((item) => item.field === 'role')?.value
    setFilters((current) => ({
      ...current,
      role: typeof nextRole === 'string' ? (nextRole as EmployeeRole) : '',
    }))
    setPaginationModel((current) => ({ ...current, page: 0 }))
  }

  const handleSortModelChange = (model: GridSortModel) => {
    setSortModel(model.slice(0, 1))
    setPaginationModel((current) => ({ ...current, page: 0 }))
  }

  const filteredCountLabel =
    rowCount === 1 ? '1 employee found' : `${rowCount.toLocaleString()} employees found`

  return (
    <Box component="main" className="app-shell">
      <Container maxWidth="xl" className="app-container">
        <Stack spacing={3}>
          <PageHeader />
          <EmployeesMetrics
            filteredCountLabel={filteredCountLabel}
            departmentCount={departmentOptions.length}
          />
          <EmployeesTable
            rows={rows}
            rowCount={rowCount}
            roleOptions={roleOptions}
            departmentOptions={departmentOptions}
            filters={filters}
            error={error}
            isLoading={isLoading}
            paginationModel={paginationModel}
            sortModel={sortModel}
            filterModel={roleFilterModel}
            onPaginationModelChange={setPaginationModel}
            onSortModelChange={handleSortModelChange}
            onFilterModelChange={handleFilterModelChange}
            onApplyFilters={handleApplyFilters}
            onResetFilters={handleResetFilters}
          />
        </Stack>
      </Container>
    </Box>
  )
}
