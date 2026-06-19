import { Box, Paper, Stack, Typography } from '@mui/material'
import { BriefcaseIcon, SearchIcon } from '../assets/icons/AppIcons'

type EmployeesMetricsProps = {
  filteredCountLabel: string
  departmentCount: number
}

export function EmployeesMetrics({ filteredCountLabel, departmentCount }: EmployeesMetricsProps) {
  return (
    <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
      <MetricCard
        icon={<SearchIcon />}
        iconClassName="metric-icon-blue"
        value={filteredCountLabel}
        label="Current result set"
      />
      <MetricCard
        icon={<BriefcaseIcon />}
        iconClassName="metric-icon-green"
        value={`${departmentCount} departments`}
        label="Available in the directory"
      />
    </Stack>
  )
}

type MetricCardProps = {
  icon: React.ReactNode
  iconClassName: string
  value: string
  label: string
}

function MetricCard({ icon, iconClassName, value, label }: MetricCardProps) {
  return (
    <Paper className="metric-panel" elevation={0}>
      <Stack direction="row" spacing={1.5} alignItems="center">
        <Box className={`metric-icon ${iconClassName}`}>{icon}</Box>
        <Box>
          <Typography className="metric-value">{value}</Typography>
          <Typography className="metric-label">{label}</Typography>
        </Box>
      </Stack>
    </Paper>
  )
}
