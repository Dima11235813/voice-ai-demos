import * as React from 'react'
import { CssBaseline, Container, AppBar, Toolbar, Typography, Box } from '@mui/material'

export default function App() {
  return (
    <>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div">vibe-voice</Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="md">
        <Box sx={{ mt: 4 }}>
          <Typography variant="h4" gutterBottom>
            Frontend is up
          </Typography>
          <Typography variant="body1">
            React + Vite + MUI skeleton
          </Typography>
        </Box>
      </Container>
    </>
  )
}
