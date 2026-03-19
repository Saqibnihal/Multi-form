import { Box, Typography, Paper, Divider, Chip, Avatar, alpha, useTheme, Fade } from '@mui/material';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';

interface StepThreeProps {
  formData: {
    name: string;
    email: string;
    description: string;
  };
}

export default function StepThree({ formData }: StepThreeProps) {
  const theme = useTheme();

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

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
            Review Your Information
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Please verify all details before submitting
          </Typography>
        </Box>

        {/* Success Banner */}
        <Paper
          elevation={0}
          sx={{
            p: 2,
            mb: 3,
            borderRadius: 2,
            background: alpha(theme.palette.success.main, 0.08),
            border: '1px solid',
            borderColor: alpha(theme.palette.success.main, 0.2),
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
          }}
        >
          <VerifiedOutlinedIcon sx={{ color: theme.palette.success.main, fontSize: 24 }} />
          <Box>
            <Typography variant="subtitle2" fontWeight="600" color="success.main">
              Almost there!
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Please review your information carefully before submitting
            </Typography>
          </Box>
        </Paper>

        {/* User Profile Summary */}
        <Paper
          elevation={0}
          sx={{
            p: 3,
            mb: 3,
            borderRadius: 3,
            background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.02)} 0%, ${alpha(theme.palette.secondary.main, 0.02)} 100%)`,
            border: '1px solid',
            borderColor: alpha(theme.palette.divider, 0.5),
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Decorative background */}
          <Box
            sx={{
              position: 'absolute',
              top: -20,
              right: -20,
              width: 150,
              height: 150,
              borderRadius: '50%',
              background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.03)} 0%, ${alpha(theme.palette.secondary.main, 0.03)} 100%)`,
              zIndex: 0,
            }}
          />

          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Avatar
                sx={{
                  width: 56,
                  height: 56,
                  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                  fontWeight: 600,
                  fontSize: '1.2rem',
                }}
              >
                {getInitials(formData.name) || '?'}
              </Avatar>
              <Box>
                <Typography variant="h6" fontWeight="600">
                  {formData.name || 'Not provided'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {formData.email || 'Not provided'}
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* Summary Stats */}
            <Box sx={{ display: 'flex', gap: 3 }}>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Description Length
                </Typography>
                <Typography variant="body2" fontWeight="600">
                  {formData.description.length} characters
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Word Count
                </Typography>
                <Typography variant="body2" fontWeight="600">
                  {formData.description.split(/\s+/).filter(Boolean).length} words
                </Typography>
              </Box>
            </Box>
          </Box>
        </Paper>

        {/* Detailed Review Cards */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {/* Name Card */}
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 2,
              border: '1px solid',
              borderColor: alpha(theme.palette.divider, 0.5),
              transition: 'all 0.3s ease',
              '&:hover': {
                borderColor: alpha(theme.palette.primary.main, 0.3),
                boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.1)}`,
              },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: alpha(theme.palette.primary.main, 0.1),
                }}
              >
                <PersonOutlineOutlinedIcon sx={{ color: theme.palette.primary.main }} />
              </Box>
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                  <Typography variant="subtitle2" fontWeight="600">
                    Full Name
                  </Typography>
                  <Chip
                    icon={<CheckCircleOutlineOutlinedIcon />}
                    label={formData.name ? 'Provided' : 'Missing'}
                    size="small"
                    color={formData.name ? 'success' : 'error'}
                    variant="outlined"
                    sx={{ height: 24 }}
                  />
                </Box>
                <Typography variant="body1" color="text.primary">
                  {formData.name || 'Not provided'}
                </Typography>
                {!formData.name && (
                  <Typography variant="caption" color="error" sx={{ mt: 0.5, display: 'block' }}>
                    Please go back and provide your name
                  </Typography>
                )}
              </Box>
            </Box>
          </Paper>

          {/* Email Card */}
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 2,
              border: '1px solid',
              borderColor: alpha(theme.palette.divider, 0.5),
              transition: 'all 0.3s ease',
              '&:hover': {
                borderColor: alpha(theme.palette.primary.main, 0.3),
                boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.1)}`,
              },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: alpha(theme.palette.primary.main, 0.1),
                }}
              >
                <EmailOutlinedIcon sx={{ color: theme.palette.primary.main }} />
              </Box>
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                  <Typography variant="subtitle2" fontWeight="600">
                    Email Address
                  </Typography>
                  <Chip
                    icon={<CheckCircleOutlineOutlinedIcon />}
                    label={formData.email ? 'Provided' : 'Missing'}
                    size="small"
                    color={formData.email ? 'success' : 'error'}
                    variant="outlined"
                    sx={{ height: 24 }}
                  />
                </Box>
                <Typography variant="body1" color="text.primary">
                  {formData.email || 'Not provided'}
                </Typography>
                {formData.email && (
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                    We&apos;ll send a confirmation to this email
                  </Typography>
                )}
              </Box>
            </Box>
          </Paper>

          {/* Description Card */}
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 2,
              border: '1px solid',
              borderColor: alpha(theme.palette.divider, 0.5),
              transition: 'all 0.3s ease',
              '&:hover': {
                borderColor: alpha(theme.palette.primary.main, 0.3),
                boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.1)}`,
              },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: alpha(theme.palette.primary.main, 0.1),
                }}
              >
                <DescriptionOutlinedIcon sx={{ color: theme.palette.primary.main }} />
              </Box>
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Typography variant="subtitle2" fontWeight="600">
                    Description
                  </Typography>
                  <Chip
                    icon={<CheckCircleOutlineOutlinedIcon />}
                    label={formData.description ? 'Provided' : 'Missing'}
                    size="small"
                    color={formData.description ? 'success' : 'error'}
                    variant="outlined"
                    sx={{ height: 24 }}
                  />
                </Box>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    background: alpha(theme.palette.background.default, 0.5),
                    maxHeight: 120,
                    overflow: 'auto',
                  }}
                >
                  <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'pre-wrap' }}>
                    {formData.description || 'No description provided'}
                  </Typography>
                </Paper>
              </Box>
            </Box>
          </Paper>
        </Box>

        {/* Edit Reminder */}
        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center', gap: 0.5 }}>
          <EditOutlinedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
          <Typography variant="caption" color="text.secondary">
            You can go back to edit any information before submitting
          </Typography>
        </Box>

        {/* Completion Status */}
        <Box sx={{ mt: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="caption" color="text.secondary">
              Completion Status
            </Typography>
            <Typography variant="caption" fontWeight="600">
              {Object.values(formData).filter(Boolean).length}/3 fields completed
            </Typography>
          </Box>
          <Box
            sx={{
              width: '100%',
              height: 6,
              borderRadius: 3,
              background: alpha(theme.palette.primary.main, 0.1),
              overflow: 'hidden',
            }}
          >
            <Box
              sx={{
                width: `${(Object.values(formData).filter(Boolean).length / 3) * 100}%`,
                height: '100%',
                background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                borderRadius: 3,
                transition: 'width 0.5s ease',
              }}
            />
          </Box>
        </Box>
      </Box>
    </Fade>
  );
}