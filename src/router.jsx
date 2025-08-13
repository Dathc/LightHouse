import { createBrowserRouter } from 'react-router-dom';

import App from './App.jsx';
import HomePage from './pages/HomePage/HomePage.jsx';
import Community from './pages/Community.jsx';
import Events from './pages/Events.jsx';
import MyLighthouse from './pages/MyLighthouse.jsx';
import Profile from './pages/Profile.jsx';
import Requests from './pages/Requests.jsx';
import NotFound from './pages/NotFound.jsx';
import SignIn from './pages/auth/SignIn.jsx';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            { index: true, element: <HomePage /> },
            { path: 'community', element: <Community /> },
            { path: 'events', element: <Events /> },
            { path: 'my-lighthouse', element: <MyLighthouse /> },
            { path: 'profile', element: <Profile /> },
            { path: 'requests', element: <Requests /> },
            { path: '*', element: <NotFound /> },
        ],
    },
    {
        path: '/login',
        element: <SignIn />,
    },
])
