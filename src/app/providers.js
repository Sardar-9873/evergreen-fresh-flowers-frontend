'use client';

import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Provider } from 'react-redux';

import theme from './theme/theme';
import store from './redux/store';
import CartPersistence from './redux/CartPersistence';
import { AuthProvider } from './context/AuthContext';

export default function Providers({ children }) {
    return (
        <AppRouterCacheProvider>
            <ThemeProvider theme={theme}>
                <CssBaseline />

                <Provider store={store}>
                    <AuthProvider>
                    <CartPersistence />

                        {children}
                    </AuthProvider>
                </Provider>

            </ThemeProvider>
        </AppRouterCacheProvider>
    );
}
