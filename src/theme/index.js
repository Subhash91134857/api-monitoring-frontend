import { createTheme } from '@mui/material/styles';
import { palette } from './palette';
import { typography } from './typography';

export const createAppTheme = (mode = 'light') => {
    const isDark = mode === 'dark';

    return createTheme({
        palette: {
            mode,
            ...palette,
            background: {
                ...palette.background,
                default: isDark ? '#1a1a2e' : '#f7fafc',
                paper: isDark ? '#2d2d3d' : '#ffffff',
            },
            text: {
                primary: isDark ? '#ffffff' : '#1a202c',
                secondary: isDark ? '#a0aec0' : '#4a5568',
            },
        },
        typography,
        shape: {
            borderRadius: 12,
        },
        shadows: [
            'none',
            '0px 2px 4px rgba(0,0,0,0.05)',
            '0px 4px 8px rgba(0,0,0,0.05)',
            '0px 8px 16px rgba(0,0,0,0.05)',
            '0px 12px 24px rgba(0,0,0,0.05)',
            '0px 16px 32px rgba(0,0,0,0.05)',
            '0px 20px 40px rgba(0,0,0,0.05)',
            '0px 24px 48px rgba(0,0,0,0.05)',
            '0px 28px 56px rgba(0,0,0,0.05)',
            '0px 32px 64px rgba(0,0,0,0.05)',
            '0px 36px 72px rgba(0,0,0,0.05)',
            '0px 40px 80px rgba(0,0,0,0.05)',
            '0px 44px 88px rgba(0,0,0,0.05)',
            '0px 48px 96px rgba(0,0,0,0.05)',
            '0px 52px 104px rgba(0,0,0,0.05)',
            '0px 56px 112px rgba(0,0,0,0.05)',
            '0px 60px 120px rgba(0,0,0,0.05)',
            '0px 64px 128px rgba(0,0,0,0.05)',
            '0px 68px 136px rgba(0,0,0,0.05)',
            '0px 72px 144px rgba(0,0,0,0.05)',
            '0px 76px 152px rgba(0,0,0,0.05)',
            '0px 80px 160px rgba(0,0,0,0.05)',
            '0px 84px 168px rgba(0,0,0,0.05)',
            '0px 88px 176px rgba(0,0,0,0.05)',
            '0px 92px 184px rgba(0,0,0,0.05)',
        ],
        components: {
            MuiButton: {
                styleOverrides: {
                    root: {
                        borderRadius: '8px',
                        padding: '8px 20px',
                        textTransform: 'none',
                        fontWeight: 600,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            transform: 'translateY(-2px)',
                        },
                    },
                    contained: {
                        boxShadow: 'none',
                        background: palette.primary.gradient,
                        '&:hover': {
                            boxShadow: '0px 4px 12px rgba(102,126,234,0.3)',
                        },
                    },
                    outlined: {
                        borderWidth: '2px',
                        '&:hover': {
                            borderWidth: '2px',
                        },
                    },
                },
            },
            MuiCard: {
                styleOverrides: {
                    root: {
                        borderRadius: '16px',
                        boxShadow: '0px 4px 20px rgba(0,0,0,0.05)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0px 8px 30px rgba(0,0,0,0.1)',
                        },
                    },
                },
            },
            MuiPaper: {
                styleOverrides: {
                    rounded: {
                        borderRadius: '16px',
                    },
                    elevation1: {
                        boxShadow: '0px 4px 20px rgba(0,0,0,0.05)',
                    },
                },
            },
            MuiTableCell: {
                styleOverrides: {
                    root: {
                        borderBottom: `1px solid ${palette.border.light}`,
                        padding: '16px',
                    },
                    head: {
                        fontWeight: 600,
                        backgroundColor: isDark ? '#2d2d3d' : '#f8f9fa',
                        color: isDark ? '#ffffff' : '#1a202c',
                    },
                },
            },
            MuiChip: {
                styleOverrides: {
                    root: {
                        borderRadius: '8px',
                        fontWeight: 500,
                    },
                },
            },
            MuiDialog: {
                styleOverrides: {
                    paper: {
                        borderRadius: '20px',
                    },
                },
            },
            MuiAlert: {
                styleOverrides: {
                    root: {
                        borderRadius: '12px',
                    },
                },
            },
            MuiLinearProgress: {
                styleOverrides: {
                    root: {
                        borderRadius: '10px',
                        height: '6px',
                    },
                },
            },
        },
    });
};

export const theme = createAppTheme('light');