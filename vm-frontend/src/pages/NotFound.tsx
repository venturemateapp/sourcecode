import { Box, Button, Container, Typography } from '@mui/material';
import { ArrowLeft, ArrowUpRight, House } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function NotFound() {
  const navigate = useNavigate();

  return (
    <Box
      component="main"
      sx={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        overflow: 'hidden',
        position: 'relative',
        px: 2.5,
        py: { xs: 7, md: 10 },
        color: 'var(--vm-text-primary)',
        background: 'radial-gradient(ellipse at 50% 42%, rgba(16,185,129,.13), transparent 38%), var(--vm-bg-primary)',
        '@keyframes vm-orbit': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        '@keyframes vm-drift': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-9px)' },
        },
        '@media (prefers-reduced-motion: reduce)': {
          '& *, & *::before, & *::after': { animationDuration: '0.01ms !important', animationIterationCount: '1 !important', scrollBehavior: 'auto !important' },
        },
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          width: { xs: 300, sm: 420, md: 520 },
          aspectRatio: '1',
          borderRadius: '50%',
          border: '1px solid rgba(52,211,153,.08)',
          animation: 'vm-orbit 52s linear infinite',
          '&::before, &::after': {
            content: '""',
            position: 'absolute',
            border: '1px solid rgba(52,211,153,.11)',
            borderRadius: '50%',
          },
          '&::before': { inset: '10%' },
          '&::after': { inset: '22%' },
        }}
      >
        <Box sx={{ position: 'absolute', top: '13%', left: '21%', width: 7, height: 7, borderRadius: '50%', bgcolor: 'var(--vm-primary-300)', boxShadow: '0 0 22px rgba(52,211,153,.8)' }} />
        <Box sx={{ position: 'absolute', bottom: '20%', right: '11%', width: 4, height: 4, borderRadius: '50%', bgcolor: 'var(--vm-primary-400)', boxShadow: '0 0 16px rgba(52,211,153,.7)' }} />
      </Box>

      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ textAlign: 'center' }}>
          <Box
            aria-hidden="true"
            sx={{
              position: 'relative',
              width: { xs: 192, sm: 224 },
              height: { xs: 148, sm: 172 },
              mx: 'auto',
              mb: { xs: 3, md: 4 },
              animation: 'vm-drift 6s ease-in-out infinite',
            }}
          >
            <Typography
              sx={{
                position: 'absolute',
                inset: 0,
                display: 'grid',
                placeItems: 'center',
                fontSize: { xs: 96, sm: 116 },
                lineHeight: 1,
                fontWeight: 800,
                letterSpacing: '-.09em',
                background: 'linear-gradient(145deg, #d1fae5 5%, #34d399 48%, #047857 100%)',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 12px 40px rgba(16,185,129,.18))',
              }}
            >
              404
            </Typography>
            <Box sx={{ position: 'absolute', top: 13, right: 15, width: 30, height: 30, display: 'grid', placeItems: 'center', border: '1px solid rgba(110,231,183,.24)', borderRadius: '50%', color: 'var(--vm-primary-300)', bgcolor: 'rgba(10,31,22,.8)' }}>
              <ArrowUpRight size={14} />
            </Box>
          </Box>

          <Typography sx={{ color: 'var(--vm-primary-300)', fontSize: 11, fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', mb: 1.5 }}>
            Page not found
          </Typography>
          <Typography component="h1" sx={{ fontSize: { xs: 29, sm: 38 }, lineHeight: 1.18, fontWeight: 700, letterSpacing: '-.035em', mb: 1.5 }}>
            Looks like this page took a detour.
          </Typography>
          <Typography sx={{ maxWidth: 420, mx: 'auto', color: 'var(--vm-text-muted)', fontSize: 15, lineHeight: 1.8, mb: 3.5 }}>
            The link may be outdated, or the page may have moved. Let’s get you back on track.
          </Typography>

          <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 1.25 }}>
            <Button
              onClick={() => navigate('/')}
              startIcon={<House size={16} />}
              variant="contained"
              sx={{
                px: 2.25,
                py: 1.1,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 650,
                color: '#032419',
                background: 'linear-gradient(135deg, #6ee7b7, #10b981)',
                boxShadow: '0 8px 26px rgba(16,185,129,.2)',
                '&:hover': { background: 'linear-gradient(135deg, #a7f3d0, #34d399)', boxShadow: '0 10px 30px rgba(16,185,129,.28)' },
              }}
            >
              Back to home
            </Button>
            <Button
              onClick={() => navigate(-1)}
              startIcon={<ArrowLeft size={16} />}
              variant="outlined"
              sx={{
                px: 2.25,
                py: 1.1,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                color: 'var(--vm-text-secondary)',
                borderColor: 'var(--vm-border-primary)',
                '&:hover': { borderColor: 'var(--vm-primary-400)', backgroundColor: 'rgba(16,185,129,.07)' },
              }}
            >
              Go back
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
