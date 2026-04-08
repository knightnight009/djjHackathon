import React from 'react';
import { TextField, FormControl, InputLabel, Select, MenuItem, FormControlLabel, Checkbox, Box } from '@mui/material';

interface FillFormProps {
  data: any;
  onChange: (data: any) => void;
}

export default function FillForm({ data, onChange }: FillFormProps) {
  const handleChange = (e: any) => {
    onChange({ ...data, [e.target.name]: e.target.value });
  };

  const handleCheckbox = (e: any) => {
    onChange({ ...data, [e.target.name]: e.target.checked });
  };

  return (
    <Box component="form" sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}>
      <TextField
        name="department"
        label="Department/Program Area"
        value={data.department || ''}
        onChange={handleChange}
        required
      />
      <TextField
        name="submittedBy"
        label="Submitted By"
        value={data.submittedBy || ''}
        onChange={handleChange}
        required
      />
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel>Request Type</InputLabel>
        <Select
          name="requestType"
          value={data.requestType || ''}
          onChange={handleChange}
        >
          <MenuItem value="New Software Acquisition">New Software Acquisition</MenuItem>
          <MenuItem value="New Deployment / Pilot">New Deployment / Pilot</MenuItem>
          <MenuItem value="Upgrade / Major Update">Upgrade / Major Update</MenuItem>
          <MenuItem value="Other">Other</MenuItem>
        </Select>
      </FormControl>
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel>Request Priority</InputLabel>
        <Select
          name="requestPriority"
          value={data.requestPriority || ''}
          onChange={handleChange}
        >
          <MenuItem value="Routine">Routine</MenuItem>
          <MenuItem value="Urgent">Urgent</MenuItem>
        </Select>
      </FormControl>
      <TextField
        name="requesterName"
        label="Requester Name"
        value={data.requesterName || ''}
        onChange={handleChange}
        required
      />
      <TextField
        name="programArea"
        label="Program Area"
        value={data.programArea || ''}
        onChange={handleChange}
        required
      />
      <TextField
        name="phoneEmail"
        label="Phone/Email"
        value={data.phoneEmail || ''}
        onChange={handleChange}
        required
      />
      <TextField
        name="businessJustification"
        label="Business Justification"
        multiline
        rows={4}
        value={data.businessJustification || ''}
        onChange={handleChange}
        required
      />
      <TextField
        name="vendorProvider"
        label="Vendor / Provider"
        value={data.vendorProvider || ''}
        onChange={handleChange}
      />
      <TextField
        name="productNameEdition"
        label="Product Name & Edition"
        value={data.productNameEdition || ''}
        onChange={handleChange}
      />
      <FormControlLabel
        control={<Checkbox checked={data.handlesCJI || false} onChange={handleCheckbox} name="handlesCJI" />}
        label="Handles CJI"
      />
      {/* Add more fields as needed */}
    </Box>
  );
}