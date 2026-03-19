"use client";

import { useState } from "react";
import { 
  Stepper, 
  Step, 
  StepLabel, 
  Button, 
  Box, 
  Paper, 
  Typography, 
  alpha,
  useTheme,
  StepConnector,
  stepConnectorClasses,
  styled
} from "@mui/material";
import Check from '@mui/icons-material/Check';
import { stepOneSchema, stepTwoSchema } from "@/lib/validation";
import { submitForm } from "@/app/actions/submitForm";

import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
import StepThree from "./StepThree";

interface FormData {
  name: string;
  email: string;
  description: string;
}

interface FieldErrors {
  [key: string]: string;
}

const steps = ["Basic Info", "Details", "Review"];

// Custom Step Connector for premium look
const CustomConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 22,
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 3,
    border: 0,
    backgroundColor: alpha(theme.palette.primary.main, 0.1),
    borderRadius: 1,
    transition: 'all 0.3s ease',
  },
  [`&.${stepConnectorClasses.active} .${stepConnectorClasses.line}`]: {
    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  },
  [`&.${stepConnectorClasses.completed} .${stepConnectorClasses.line}`]: {
    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  },
}));

// Custom Step Icon
const CustomStepIcon = ({ active, completed, icon }: { active: boolean; completed: boolean; icon: number }) => {
  const theme = useTheme();
  
  return (
    <Box
      sx={{
        width: 44,
        height: 44,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '50%',
        background: completed 
          ? `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`
          : active 
            ? alpha(theme.palette.primary.main, 0.1)
            : alpha(theme.palette.grey[500], 0.1),
        color: completed 
          ? '#fff'
          : active 
            ? theme.palette.primary.main
            : theme.palette.text.disabled,
        border: active ? `2px solid ${theme.palette.primary.main}` : 'none',
        transition: 'all 0.3s ease',
        fontWeight: 600,
        fontSize: '1.1rem',
        boxShadow: active ? `0 0 20px ${alpha(theme.palette.primary.main, 0.3)}` : 'none',
      }}
    >
      {completed ? <Check sx={{ fontSize: 24 }} /> : icon}
    </Box>
  );
};

export default function StepperForm() {
  const theme = useTheme();
  const [activeStep, setActiveStep] = useState<number>(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    description: "",
  });

  const handleNext = async () => {
    setIsSubmitting(true);
    setErrors({});
    
    try {
      if (activeStep === 0) {
        stepOneSchema.parse(formData);
      }

      if (activeStep === 1) {
        stepTwoSchema.parse(formData);
      }

      if (activeStep === steps.length - 1) {
        // FINAL SUBMIT
        const res = await submitForm(formData);

        if (res.success) {
          // Show success message (you could replace with a toast notification)
          alert("Form submitted successfully ✅");

          localStorage.removeItem("formData");
          setActiveStep(0);
          setFormData({
            name: "",
            email: "",
            description: "",
          });
          setIsSubmitting(false);
          return;
        }
      }
      
      setActiveStep((prev) => prev + 1);
    } catch (error: any) {
      if (error?.issues) {
        const fieldErrors: FieldErrors = {};

        error.issues.forEach((err: any) => {
          fieldErrors[err.path[0]] = err.message;
        });

        setErrors(fieldErrors);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const updateFields = (fields: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  const renderStep = () => {
    switch (activeStep) {
      case 0:
        return (
          <StepOne
            formData={formData}
            updateFields={updateFields}
            errors={errors}
          />
        );
      case 1:
        return (
          <StepTwo
            formData={formData}
            updateFields={updateFields}
            errors={errors}
          />
        );
      case 2:
        return <StepThree formData={formData} />;
      default:
        return <div>Done</div>;
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'flex-start',
        background: (theme) => `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.03)} 0%, ${alpha(theme.palette.secondary.main, 0.03)} 100%)`,
        position: 'relative',
        py: 4,
      }}
    >
      {/* Decorative Elements */}
      <Box
        sx={{
          position: 'absolute',
          top: '20%',
          right: '5%',
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: (theme) => `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.08)} 0%, ${alpha(theme.palette.secondary.main, 0.08)} 100%)`,
          filter: 'blur(60px)',
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '10%',
          left: '5%',
          width: 250,
          height: 250,
          borderRadius: '50%',
          background: (theme) => `linear-gradient(135deg, ${alpha(theme.palette.secondary.main, 0.08)} 0%, ${alpha(theme.palette.primary.main, 0.08)} 100%)`,
          filter: 'blur(60px)',
          zIndex: 0,
        }}
      />

      <Paper
        elevation={0}
        sx={{
          width: { xs: '95%', sm: '80%', md: '60%' },
          margin: 'auto',
          mt: 5,
          p: { xs: 3, sm: 4, md: 5 },
          borderRadius: 4,
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)',
          border: '1px solid',
          borderColor: 'rgba(255, 255, 255, 0.3)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Header */}
        <Box sx={{ mb: 5, textAlign: 'center' }}>
          <Typography
            variant="h4"
            fontWeight="700"
            sx={{
              mb: 1,
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Complete Your Request
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Fill in the information below to submit your request
          </Typography>
        </Box>

        {/* Stepper */}
        <Stepper
          activeStep={activeStep}
          alternativeLabel
          connector={<CustomConnector />}
          sx={{ mb: 4 }}
        >
          {steps.map((label, index) => (
            <Step key={label}>
              <StepLabel
                StepIconComponent={(props) => (
                  <CustomStepIcon
                    {...props}
                    icon={index + 1}
                    active={activeStep === index}
                    completed={activeStep > index}
                  />
                )}
              >
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: activeStep === index ? 600 : 400,
                    color: activeStep === index ? 'text.primary' : 'text.secondary',
                    transition: 'color 0.3s ease',
                  }}
                >
                  {label}
                </Typography>
              </StepLabel>
            </Step>
          ))}
        </Stepper>

        {/* Form Content */}
        <Box sx={{ mt: 4, minHeight: 300 }}>
          {renderStep()}
        </Box>

        {/* Navigation Buttons */}
        <Box
          sx={{
            mt: 5,
            display: 'flex',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Button
            disabled={activeStep === 0 || isSubmitting}
            onClick={handleBack}
            variant="outlined"
            sx={{
              py: 1.5,
              px: 4,
              borderRadius: 2,
              textTransform: 'none',
              fontSize: '1rem',
              fontWeight: 500,
              borderColor: alpha(theme.palette.primary.main, 0.3),
              color: 'text.primary',
              '&:hover': {
                borderColor: 'primary.main',
                background: alpha(theme.palette.primary.main, 0.02),
              },
            }}
          >
            Back
          </Button>

          <Button
            variant="contained"
            onClick={handleNext}
            disabled={isSubmitting}
            sx={{
              py: 1.5,
              px: 4,
              borderRadius: 2,
              textTransform: 'none',
              fontSize: '1rem',
              fontWeight: 600,
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
              boxShadow: `0 8px 16px ${alpha(theme.palette.primary.main, 0.2)}`,
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: `0 12px 24px ${alpha(theme.palette.primary.main, 0.3)}`,
              },
              '&:disabled': {
                background: alpha(theme.palette.grey[500], 0.2),
                boxShadow: 'none',
              },
            }}
          >
            {isSubmitting ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box
                  sx={{
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    border: '2px solid',
                    borderColor: 'rgba(255,255,255,0.3)',
                    borderTopColor: '#fff',
                    animation: 'spin 1s linear infinite',
                    '@keyframes spin': {
                      '0%': { transform: 'rotate(0deg)' },
                      '100%': { transform: 'rotate(360deg)' },
                    },
                  }}
                />
                <span>Processing...</span>
              </Box>
            ) : (
              activeStep === steps.length - 1 ? "Submit Request" : "Continue"
            )}
          </Button>
        </Box>

        {/* Progress Indicator */}
        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
          <Typography variant="caption" color="text.secondary">
            Step {activeStep + 1} of {steps.length}
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}