import React, { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button } from '@mui/material';
import axios from 'axios';

interface SoftwareRequest {
  id: number;
  requesterName: string;
  phoneEmail: string;
  productNameEdition: string;
  status: string;
  assignedApprover: string;
  dueDate: string;
}

export default function SubmittedRequests() {
  const [requests, setRequests] = useState<SoftwareRequest[]>([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await axios.get('/api/softwareRequests');
      setRequests(response.data);
    } catch (error) {
      console.error('Error fetching requests', error);
    }
  };

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Request ID</TableCell>
            <TableCell>Requester Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Software Requested</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Approver</TableCell>
            <TableCell>SLA / Due Date</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {requests.map((request) => (
            <TableRow key={request.id}>
              <TableCell>{request.id}</TableCell>
              <TableCell>{request.requesterName}</TableCell>
              <TableCell>{request.phoneEmail}</TableCell>
              <TableCell>{request.productNameEdition}</TableCell>
              <TableCell>{request.status}</TableCell>
              <TableCell>{request.assignedApprover}</TableCell>
              <TableCell>{request.dueDate}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Button onClick={fetchRequests}>Refresh</Button>
    </TableContainer>
  );
}