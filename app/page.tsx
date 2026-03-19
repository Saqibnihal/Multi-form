'use client';

import { Button, Box, Typography, Container, Paper, alpha } from '@mui/material';
import { useRouter } from 'next/navigation';
import DescriptionIcon from '@mui/icons-material/Description';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import SpeedIcon from '@mui/icons-material/Speed';
import SecurityIcon from '@mui/icons-material/Security';

interface Feature {
  icon: React.ReactElement;
  title: string;
  description: string;
}

interface Stat {
  value: string;
  label: string;
}

export default function Home(): React.ReactElement {
  const router = useRouter();

  const features: Feature[] = [
    {
      icon: <SpeedIcon sx={{ color: 'primary.main' }} />,
      title: 'Lightning Fast',
      description: 'Complete your forms in minutes with our optimized workflow',
    },
    {
      icon: <SecurityIcon sx={{ color: 'primary.main' }} />,
      title: 'Secure & Private',
      description: 'Your data is encrypted and protected at all times',
    },
    {
      icon: <CheckCircleOutlineIcon sx={{ color: 'primary.main' }} />,
      title: 'Easy to Use',
      description: 'Intuitive interface guides you through each step',
    },
  ];

  const stats: Stat[] = [
    { value: '10k+', label: 'Forms Completed' },
    { value: '99.9%', label: 'Satisfaction Rate' },
    { value: '24/7', label: 'Support' },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: (theme) => `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative Elements */}
      <Box
        sx={{
          position: 'absolute',
          top: -100,
          right: -50,
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: (theme) => `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
          filter: 'blur(80px)',
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -100,
          left: -50,
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: (theme) => `linear-gradient(135deg, ${alpha(theme.palette.secondary.main, 0.1)} 0%, ${alpha(theme.palette.primary.main, 0.1)} 100%)`,
          filter: 'blur(80px)',
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            overflow: 'hidden',
            background: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(10px)',
            border: '1px solid',
            borderColor: 'rgba(255, 255, 255, 0.3)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          }}
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr' },
              gap: 0,
            }}
          >
            {/* Left Column - Main Content */}
            <Box
              sx={{
                p: { xs: 4, md: 8 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  mb: 3,
                  px: 2,
                  py: 1,
                  borderRadius: 100,
                  background: (theme) => alpha(theme.palette.primary.main, 0.1),
                  color: 'primary.main',
                  width: 'fit-content',
                }}
              >
                <DescriptionIcon fontSize="small" />
                <Typography variant="caption" fontWeight="600">
                  Streamlined Workflow
                </Typography>
              </Box>

              <Typography
                variant="h2"
                fontWeight="800"
                sx={{
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  lineHeight: 1.2,
                  mb: 2,
                  background: 'linear-gradient(135deg, #1a1a1a 0%, #4a4a4a 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Form Workflow App
              </Typography>

              <Typography
                variant="h5"
                sx={{
                  mb: 3,
                  color: 'text.secondary',
                  fontWeight: 400,
                  lineHeight: 1.6,
                }}
              >
                Streamline your requests with our intelligent, step-by-step form system.
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  mb: 4,
                  color: 'text.secondary',
                  fontSize: '1.1rem',
                }}
              >
                Experience a seamless way to submit and manage your requests with our
                modern, intuitive interface designed for efficiency.
              </Typography>

              <Button
                variant="contained"
                size="large"
                onClick={() => router.push('/form')}
                endIcon={<ArrowForwardIcon />}
                sx={{
                  py: 2,
                  px: 4,
                  width: 'fit-content',
                  borderRadius: 2,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  textTransform: 'none',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  boxShadow: '0 10px 20px rgba(102, 126, 234, 0.3)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 15px 30px rgba(102, 126, 234, 0.4)',
                  },
                }}
              >
                Start Your Request
              </Button>
            </Box>

           
            
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}