// Stylesheets
// import './App.css';

import logo from './assets/images/logo.png';

import { Suspense, lazy } from 'react';

// Plug-ins
import { BrowserRouter as Router, Switch, Route, Link, NavLink } from 'react-router-dom';
import axios from 'axios';
import { ReactQueryDevtools } from 'react-query/devtools';
import { QueryClient, QueryClientProvider } from 'react-query';

// Context
import AuthProvider from './contexts/AuthContext';

// Components
import PrivateRoute from './components/auth/PrivateRoute';
import ScrollToTop from './components/layouts/ScrollToTop';

const Header = lazy(() => import('./components/layouts/Header'));
const SideBar = lazy(() => import('./components/layouts/SideBar'));

const NotFound = lazy(() => import('./components/pages/NotFound'));
const Login = lazy(() => import('./components/pages/Login'));
const Dashboard = lazy(() => import('./components/pages/Dashboard'));
const PlaceBet = lazy(() => import('./components/pages/PlaceBet'));
const Transactions = lazy(() => import('./components/pages/Transactions'));
const BetHistory = lazy(() => import('./components/pages/BetHistory'));
const CashIn = lazy(() => import('./components/pages/CashIn'));
const CashOut = lazy(() => import('./components/pages/CashOut'));
const Profile = lazy(() => import('./components/pages/Profile'));
const Settings = lazy(() => import('./components/pages/Settings'));

function App() {
    // * Dark Mode
    // On page load or when changing themes, best to add inline in `head` to avoid FOUC
    // if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    //     document.querySelector('html').classList.add('dark');
    // } else {
    //     document.querySelector('html').classList.remove('dark');
    // }

    // Whenever the user explicitly chooses light mode
    // localStorage.theme = 'light'

    // Whenever the user explicitly chooses dark mode
    // localStorage.theme = 'dark'

    // Whenever the user explicitly chooses to respect the OS preference
    // localStorage.removeItem('theme');

    // Axios Config
    // axios.defaults.headers.post['Access-Control-Allow-Origin'] ='*';
    axios.defaults.baseURL = 'http://localhost/transcription_api';

    const queryClient = new QueryClient();

    const title = <span className="text-lg font-semibold tracking-wider text-black uppercase">Transcription</span>;
    const navItems = [
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>,
            link: 'dashboard',
            title: 'Dashboard',
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>,
            link: 'records',
            title: 'Records',
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>,
            link: 'users',
            title: 'Users',
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>,
            link: 'logs',
            title: 'Logs',
        },
    ];

    return (
        <QueryClientProvider client={queryClient}>
            <Router>
                <Suspense fallback={<div className="bg-white h-screen w-screen"></div>}>
                    <ScrollToTop />
                    <AuthProvider>
                        <div className="App">
                            <Switch>
                                <Route exact path={['/', '/login']} component={Login} />
                                {/* <Route exact path="/signup" component={SignUp} /> */}

                                <PrivateRoute exact path={[
                                    '/dashboard',
                                    '/bet/:eventid/:eventinfo/:raceid',
                                    '/transactions',
                                    '/bet-history',
                                    '/cash-in',
                                    '/cash-out',
                                    '/profile',
                                    '/settings',
                                ]}
                                    component={props => (
                                        <div className="flex h-screen bg-gray-200">

                                            <SideBar title={
                                                <Link to="/dashboard">
                                                    <img src={logo} alt="Logo" className="inline-block mr-3" width="36" height="32" />
                                                    {title}
                                                </Link>
                                            }>
                                                {
                                                    navItems.map(item => 
                                                        <NavLink to={item.link} key={item.link}
                                                            className="flex items-center px-6 py-3 mb-1 text-sm font-semibold text-gray-500 bg-white hover:text-black focus:text-black focus:outline-none border-l-4 border-white transition-colors duration-150 -rounded-md"
                                                            activeClassName="text-black border-blue-500"
                                                        >
                                                            {item.icon}
                                                            {item.title}
                                                        </NavLink>
                                                    )
                                                }
                                            </SideBar>

                                            <div className="flex flex-col flex-1 w-full">
                                                {/* Header */}
                                                <Switch>
                                                    <PrivateRoute path={['/']} component={props => {
                                                        return <>
                                                            <Header {...props}
                                                                fixed={true}
                                                                // innerPage={props.location.pathname !== '/dashboard'}
                                                                title={title}
                                                            >
                                                                {/* <Link to="/profile">Profile</Link>
                                                                <Link to="/settings">Settings</Link>
                                                                <Link to="/cash-in">Cash-In</Link>
                                                                <Link to="/cash-out">Cash-Out</Link> */}
                                                            </Header>
                                                            
                                                        </>
                                                    }

                                                    } />
                                                </Switch>

                                                {/* Body */}
                                                <div className="h-full overflow-y-auto p-8">
                                                    <Switch>
                                                        <PrivateRoute exact path="/dashboard" component={Dashboard} />
                                                        <PrivateRoute exact path="/bet/:eventid/:eventinfo/:raceid" component={PlaceBet} />
                                                        <PrivateRoute exact path="/transactions" component={Transactions} />
                                                        <PrivateRoute exact path="/bet-history" component={BetHistory} />
                                                        <PrivateRoute exact path="/cash-out" component={CashOut} />
                                                        <PrivateRoute exact path="/cash-in" component={CashIn} />
                                                        <PrivateRoute exact path="/profile" component={Profile} />
                                                        <PrivateRoute exact path="/settings" component={Settings} />
                                                    </Switch>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                />

                                <Route path="*" component={NotFound} />
                            </Switch>
                        </div>
                    </AuthProvider>
                </Suspense>
            </Router>
            <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
    );
}

export default App;
