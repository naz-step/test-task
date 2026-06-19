import { Box, Paper, Stack, Typography } from '@mui/material'
import { GroupsIcon } from '../assets/icons/AppIcons'

export function PageHeader() {
  return (
    <Paper className="page-header" elevation={0}>
      <Stack
        direction="row"
        spacing={2.5}
        alignItems="center"
        justifyContent="flex-start"
      >
        <Stack spacing={1.4}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Box className="header-icon">
              <GroupsIcon />
            </Box>
            <Typography component="p" className="eyebrow">
              Company directory
            </Typography>
          </Stack>
          <Box>
            <Typography variant="h3" component="h1">
              Employees
            </Typography>
            <Typography color="text.secondary" className="header-copy">
              Browse the organization, refine by department, and audit role coverage without
              loading the full dataset into the table.
            </Typography>
          </Box>
        </Stack>
      </Stack>
    </Paper>
  )
}
