import React from 'react';
import { Card, CardContent, Typography, Grid } from '@mui/material';

interface DecisionCenterProps {
  data: any;
  onChange: (data: any) => void;
}

export default function DecisionCenter({ data, onChange }: DecisionCenterProps) {
  // Simulate AI evaluation
  const evaluation = {
    requestId: 'REQ-2024-001',
    route: 'IT Approval',
    status: 'Ready to Submit',
    complianceResult: 'Compliant',
    estimatedCost: 5000,
    fulfillmentTicket: 'TICK-123',
    assignedApprover: 'John Doe',
    aiSummary: 'Request for Adobe Acrobat Pro appears standard with no high-risk indicators.',
    recommendedAction: 'Approve',
    decisionReasons: 'Software is in approved list, no CJI handling.',
    workflowSteps: '1. Submit 2. IT Review 3. Approval'
  };

  // Update data with evaluation
  React.useEffect(() => {
    onChange({ ...data, ...evaluation });
  }, []);

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6">Request ID</Typography>
            <Typography>{evaluation.requestId}</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6">Route</Typography>
            <Typography>{evaluation.route}</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6">Status</Typography>
            <Typography>{evaluation.status}</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6">Compliance Result</Typography>
            <Typography>{evaluation.complianceResult}</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant="h6">AI Summary</Typography>
            <Typography>{evaluation.aiSummary}</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant="h6">Recommended Action</Typography>
            <Typography>{evaluation.recommendedAction}</Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}