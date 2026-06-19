import { Box, Button, Container, Paper, Stack, Typography } from '@mui/material'

export function NotFoundPage() {
  return (
    <Box component="main" className="not-found-shell">
      <Container maxWidth="sm">
        <Paper className="not-found-panel" elevation={0}>
          <Stack spacing={2.5} alignItems="flex-start">
            <Typography className="not-found-code">404</Typography>
            <Box>
              <Typography variant="h3" component="h1">
                Page not found
              </Typography>
              <Typography color="text.secondary" mt={1}>
                The page you requested does not exist in this employee directory.
              </Typography>
            </Box>
            <Button variant="contained" href="/">
              Back to employees
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  )
}
