import { createBrowserRouter } from 'react-router-dom';
import Landing from './components/widgets/Landing';
import Dashboard from './components/widgets/Dashboard';
import SignUp from './components/widgets/SignUp';
import SignIn from './components/widgets/SignIn';
import ProtectedRoute from './services/ProtectedRoute';
import NonAuthRoute from './services/NonAuthRoute';

export const router = createBrowserRouter(
    [
        {
            path: '/',
            element: <Landing />
        },
        {
            path: '/dashboard',
            element: <ProtectedRoute><Dashboard /></ProtectedRoute>
        },
        {
            path: '/signup',
            element: <NonAuthRoute><SignUp /></NonAuthRoute>
        },
        {
            path: '/signin',
            element: <NonAuthRoute><SignIn /></NonAuthRoute>
        },
    ]
)