import { TextField, Box, Typography, Paper, alpha, useTheme, Fade } from '@mui/material';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import FormatListBulletedOutlinedIcon from '@mui/icons-material/FormatListBulletedOutlined';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';

interface StepTwoProps {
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

export default function StepTwo({ formData, updateFields, errors }: StepTwoProps) {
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
            Additional Details
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Tell us more about your request
          </Typography>
        </Box>

        {/* Form Field */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Description Field */}
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <DescriptionOutlinedIcon sx={{ color: theme.palette.primary.main, fontSize: 20 }} />
              <Typography variant="body2" fontWeight="500" color="text.primary">
                Description
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
                {formData.description.length}/500
              </Typography>
            </Box>
            <TextField
              fullWidth
              placeholder="Describe your request in detail..."
              multiline
              rows={6}
              value={formData.description}
              onChange={(e) => {
                if (e.target.value.length <= 500) {
                  updateFields({ description: e.target.value });
                }
              }}
              error={!!errors.description}
              helperText={errors.description}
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
                  lineHeight: 1.6,
                  '&::placeholder': {
                    color: alpha(theme.palette.text.secondary, 0.7),
                    opacity: 1,
                    fontStyle: 'italic',
                  },
                },
              }}
            />
          </Box>

          {/* Writing Tips */}
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 2,
              background: alpha(theme.palette.info.main, 0.04),
              border: '1px solid',
              borderColor: alpha(theme.palette.info.main, 0.1),
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <LightbulbOutlinedIcon sx={{ color: theme.palette.warning.main, fontSize: 20 }} />
              <Typography variant="subtitle2" fontWeight="600" color="text.primary">
                Tips for a great description
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {[
                'Be specific about what you need',
                'Include any relevant deadlines',
                'Mention specific requirements or preferences',
                'Add context to help us understand your request better',
              ].map((tip, index) => (
                <Box key={index} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                  <FormatListBulletedOutlinedIcon 
                    sx={{ 
                      color: theme.palette.primary.main, 
                      fontSize: 16,
                      mt: 0.3,
                      flexShrink: 0,
                    }} 
                  />
                  <Typography variant="body2" color="text.secondary">
                    {tip}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>

          {/* Example Card */}
          <Paper
            elevation={0}
            sx={{
              p: 2,
              borderRadius: 2,
              background: alpha(theme.palette.primary.main, 0.02),
              border: '1px dashed',
              borderColor: alpha(theme.palette.primary.main, 0.3),
            }}
          >
            <Typography variant="caption" color="primary.main" fontWeight="600" sx={{ display: 'block', mb: 1 }}>
              📝 Example
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
              &ldquo;I need help with setting up a new project management workflow for my team of 5 people. 
              We&apos;re currently using Trello but looking for something more robust with time tracking features. 
              Ideally, we&apos;d like to implement this within the next two weeks.&rdquo;
            </Typography>
          </Paper>

          {/* Character count indicator */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: 1,
            }}
          >
            <Box
              sx={{
                width: 100,
                height: 4,
                borderRadius: 2,
                background: alpha(theme.palette.primary.main, 0.1),
                overflow: 'hidden',
              }}
            >
              <Box
                sx={{
                  width: `${(formData.description.length / 500) * 100}%`,
                  height: '100%',
                  background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                  borderRadius: 2,
                  transition: 'width 0.3s ease',
                }}
              />
            </Box>
            <Typography variant="caption" color="text.secondary">
              {formData.description.length}/500 characters
            </Typography>
          </Box>
        </Box>
      </Box>
    </Fade>
  );
}