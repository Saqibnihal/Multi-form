import { TextField, Box, Typography, Paper, alpha, useTheme, Fade } from '@mui/material';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';

interface StepOneProps {
  formData: {
    name: string;
    email: string;
    description: string;
  };
  updateFields: (fields: Partial<{ name: string; email: string; description: string }>) => void;
  errors: {
    name?: string;
    email?: string;
    description?: string;
  };
}

export default function StepOne({ formData, updateFields, errors }: StepOneProps) {
  const theme = useTheme();

  return (
    <Fade in={true} timeout={500}>
      <Box>
        {/* Step Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography
            variant="h5"
            fontWeight="600"
            sx={{
              mb: 1,
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Basic Information
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Let&apos;s start with your contact details
          </Typography>
        </Box>

        {/* Form Fields */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Name Field */}
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <PersonOutlineOutlinedIcon sx={{ color: theme.palette.primary.main, fontSize: 20 }} />
              <Typography variant="body2" fontWeight="500" color="text.primary">
                Full Name
              </Typography>
            </Box>
            <TextField
              fullWidth
              placeholder="Enter your full name"
              value={formData.name}
              onChange={(e) => updateFields({ name: e.target.value })}
              error={!!errors.name}
              helperText={errors.name}
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  backgroundColor: alpha(theme.palette.common.white, 0.8),
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.common.white, 0.95),
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: alpha(theme.palette.primary.main, 0.5),
                    },
                  },
                  '&.Mui-focused': {
                    backgroundColor: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: theme.palette.primary.main,
                      borderWidth: 2,
                    },
                  },
                  '&.Mui-error': {
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: theme.palette.error.main,
                    },
                  },
                },
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: alpha(theme.palette.divider, 0.5),
                },
                '& .MuiFormHelperText-root': {
                  marginLeft: 0,
                  fontWeight: 500,
                  fontSize: '0.75rem',
                },
              }}
              InputProps={{
                sx: {
                  fontSize: '1rem',
                  '&::placeholder': {
                    color: alpha(theme.palette.text.secondary, 0.7),
                    opacity: 1,
                  },
                },
              }}
            />
          </Box>

          {/* Email Field */}
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <EmailOutlinedIcon sx={{ color: theme.palette.primary.main, fontSize: 20 }} />
              <Typography variant="body2" fontWeight="500" color="text.primary">
                Email Address
              </Typography>
            </Box>
            <TextField
              fullWidth
              placeholder="Enter your email address"
              type="email"
              value={formData.email}
              onChange={(e) => updateFields({ email: e.target.value })}
              error={!!errors.email}
              helperText={errors.email}
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  backgroundColor: alpha(theme.palette.common.white, 0.8),
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.common.white, 0.95),
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: alpha(theme.palette.primary.main, 0.5),
                    },
                  },
                  '&.Mui-focused': {
                    backgroundColor: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: theme.palette.primary.main,
                      borderWidth: 2,
                    },
                  },
                  '&.Mui-error': {
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: theme.palette.error.main,
                    },
                  },
                },
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: alpha(theme.palette.divider, 0.5),
                },
                '& .MuiFormHelperText-root': {
                  marginLeft: 0,
                  fontWeight: 500,
                  fontSize: '0.75rem',
                },
              }}
              InputProps={{
                sx: {
                  fontSize: '1rem',
                  '&::placeholder': {
                    color: alpha(theme.palette.text.secondary, 0.7),
                    opacity: 1,
                  },
                },
              }}
            />
          </Box>

          {/* Help Tip */}
          <Paper
            elevation={0}
            sx={{
              mt: 2,
              p: 2,
              borderRadius: 2,
              background: alpha(theme.palette.info.main, 0.05),
              border: '1px solid',
              borderColor: alpha(theme.palette.info.main, 0.1),
            }}
          >
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
              <strong>✨ Tip:</strong> Use your professional email address for work-related requests.
            </Typography>
          </Paper>
        </Box>
      </Box>
    </Fade>
  );
}