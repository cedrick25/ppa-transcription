// Stylesheets
// import './App.css';

import logo from './assets/images/logo.png';

import { Suspense, lazy } from 'react';

// Plug-ins
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import axios from 'axios';
import { ReactQueryDevtools } from 'react-query/devtools';
import { QueryClient, QueryClientProvider } from 'react-query';

// Context
import AuthProvider from './contexts/AuthContext';

// Components
import PrivateRoute from './components/auth/PrivateRoute';
import ScrollToTop from './components/layouts/ScrollToTop';

const Navbar = lazy(() => import('./components/layouts/Header'));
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

    return (
        <QueryClientProvider client={queryClient}>
            <Router>
                <Suspense fallback={<div className="bg-white h-screen w-screen"></div>}>
                    <ScrollToTop />
                    <AuthProvider>
                        <div className="App">
                            

                            {/* Body */}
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
                                            <SideBar title="Transcription"/>

                                            <div className="flex flex-col flex-1 w-full">
                                                {/* Top Nav */}
                                                <Switch>
                                                    <PrivateRoute path={['/']} component={props => {
                                                        return <>
                                                            <Navbar {...props}
                                                                fixed={true}
                                                                innerPage={props.location.pathname !== '/dashboard'}
                                                                title={
                                                                    <Switch>
                                                                        <Route path="/dashboard">
                                                                            <img src={logo} alt="Logo" className="inline-block" width="36" height="32" />
                                                                        </Route>
                                                                        <Route path="/bet/:eventid/:eventinfo/:raceid">Bet</Route>
                                                                        <Route path="/bet-history">Bet History</Route>
                                                                        <Route path="/transactions">Transactions</Route>
                                                                        <Route path="/cash-out">Cash-Out</Route>
                                                                        <Route path="/cash-in">Cash-In</Route>
                                                                        <Route path="/transfer">Transfer</Route>
                                                                        <Route path="/profile">Profile</Route>
                                                                        <Route path="/settings">Settings</Route>
                                                                    </Switch>
                                                                }
                                                            >
                                                                {/* <Link to="/profile">Profile</Link>
                                                                <Link to="/settings">Settings</Link>
                                                                <Link to="/cash-in">Cash-In</Link>
                                                                <Link to="/cash-out">Cash-Out</Link> */}
                                                            </Navbar>
                                                            
                                                        </>
                                                    }

                                                    } />
                                                </Switch>

                                                {/* <div className="w-full xl:w-10/12 mx-auto p-7"> */}
                                                <div className="h-full overflow-y-auto">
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
