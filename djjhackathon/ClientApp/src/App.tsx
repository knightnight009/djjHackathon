import React, { useState } from 'react';
import { Tabs, Tab, Box, Container } from '@mui/material';
import RequestSoftware from './components/RequestSoftware';
import SubmittedRequests from './components/SubmittedRequests';

function App() {
  const [value, setValue] = useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mt: 2 }}>
        <Tabs value={value} onChange={handleChange} aria-label="software request tabs">
          <Tab label="Request Software" />
          <Tab label="Submitted Requests" />
        </Tabs>
      </Box>
      <Box sx={{ mt: 2 }}>
        {value === 0 && <RequestSoftware />}
        {value === 1 && <SubmittedRequests />}
      </Box>
    </Container>
  );
}

export default App;