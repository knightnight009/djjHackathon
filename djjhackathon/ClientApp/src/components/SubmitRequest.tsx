import React from 'react';
import { Button, Typography, Box } from '@mui/material';
import axios from 'axios';

interface SubmitRequestProps {
  data: any;
}

export default function SubmitRequest({ data }: SubmitRequestProps) {
  const handleSubmit = async () => {
    try {
      await axios.post('/api/softwareRequests', data);
      alert('Request submitted successfully!');
    } catch (error) {
      alert('Error submitting request');
    }
  };

  return (
    <Box>
      <Typography variant="h6">Review and Submit</Typography>
      <pre>{JSON.stringify(data, null, 2)}</pre>
      <Button variant="contained" color="primary" onClick={handleSubmit}>
        Submit Request
      </Button>
    </Box>
  );
}