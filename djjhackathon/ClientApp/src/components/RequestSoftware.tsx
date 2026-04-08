import React, { useState } from 'react';
import { Stepper, Step, StepLabel, Box, Button, Typography } from '@mui/material';
import FillForm from './FillForm';
import DecisionCenter from './DecisionCenter';
import SubmitRequest from './SubmitRequest';

const steps = ['Fill Form', 'Decision Center', 'Submit'];

export default function RequestSoftware() {
  const [activeStep, setActiveStep] = useState(0);
  const [requestData, setRequestData] = useState<any>({});

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const getStepContent = (step: number) => {
    switch (step) {
      case 0:
        return <FillForm data={requestData} onChange={setRequestData} />;
      case 1:
        return <DecisionCenter data={requestData} onChange={setRequestData} />;
      case 2:
        return <SubmitRequest data={requestData} />;
      default:
        return 'Unknown step';
    }
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      <Box sx={{ mt: 2, mb: 1 }}>
        {getStepContent(activeStep)}
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
        <Button
          color="inherit"
          disabled={activeStep === 0}
          onClick={handleBack}
          sx={{ mr: 1 }}
        >
          Back
        </Button>
        <Box sx={{ flex: '1 1 auto' }} />
        {activeStep === steps.length - 1 ? (
          <Button onClick={handleReset}>Reset</Button>
        ) : (
          <Button onClick={handleNext}>Next</Button>
        )}
      </Box>
    </Box>
  );
}