// Stylesheets
// import './App.css';

import logo from './assets/images/logo.png';

import { Suspense, lazy } from 'react';

// Plug-ins
import { BrowserRouter as Router, Switch, Route, Link } from 'react-router-dom';
import axios from 'axios';
import { ReactQueryDevtools } from 'react-query/devtools';
import { QueryClient, QueryClientProvider } from 'react-query';

// Context
import AuthProvider from './contexts/AuthContext';

// Components
import PrivateRoute from './components/auth/PrivateRoute';
import ScrollToTop from './components/layouts/ScrollToTop';

const Header          = lazy(() => import('./components/layouts/Header'));
const SideBar         = lazy(() => import('./components/layouts/SideBar'));
const Navigation      = lazy(() => import('./components/partials/Navigation')); 

const NotFound        = lazy(() => import('./components/pages/NotFound'));
const Login           = lazy(() => import('./components/pages/Login'));
const AccountSettings = lazy(() => import('./components/pages/AccountSettings'));
const ChangePassword  = lazy(() => import('./components/pages/ChangePassword'));
const UpdateProfile   = lazy(() => import('./components/pages/UpdateProfile'));
const Meetings        = lazy(() => import('./components/pages/Meetings'));
const MeetingForm     = lazy(() => import('./components/pages/MeetingForm'));
const Minutes         = lazy(() => import('./components/pages/Minutes'));
const TopicForm       = lazy(() => import('./components/pages/TopicForm'));
const MinutesDownload = lazy(() => import('./components/pages/MinutesDownload'));
const Room            = lazy(() => import('./components/pages/Room'));
const Transcript      = lazy(() => import('./components/pages/Transcript'));
const Users           = lazy(() => import('./components/pages/Users'));
const UserForm        = lazy(() => import('./components/pages/UserForm'));
const Regions         = lazy(() => import('./components/pages/Regions'));
const RegionForm      = lazy(() => import('./components/pages/RegionForm'));
const Offices         = lazy(() => import('./components/pages/Offices'));
const OfficeForm      = lazy(() => import('./components/pages/OfficeForm'));
const Positions       = lazy(() => import('./components/pages/Positions'));
const PositionForm    = lazy(() => import('./components/pages/PositionForm'));
const Logs            = lazy(() => import('./components/pages/Logs'));
const Notifications   = lazy(() => import('./components/pages/Notifications'));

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
    axios.defaults.baseURL = `http://${process.env.REACT_APP_API_SERVER}/transcription_api`;

    const queryClient = new QueryClient();

    const title = <span className="text-lg font-semibold tracking-wider text-black uppercase">Transcription</span>;
    const privateRoutes = [
        '/account-settings',
        '/account-settings/update-profile',
        '/account-settings/change-password',
        '/meetings',
        '/meetings/create',
        '/meetings/update/:meeting_id',
        '/meetings/:meeting_id',
        '/meetings/:meeting_id/transcript',
        '/meetings/:meeting_id/minutes',
        '/meetings/:meeting_id/minutes/download',
        '/meetings/:meeting_id/topics/create',
        '/meetings/:meeting_id/topics/update/:topic_id',
        '/users',
        '/users/create',
        '/users/update/:user_id',
        '/regions',
        '/regions/create',
        '/regions/update/:region_id',
        '/offices',
        '/offices/create',
        '/offices/update/:office_id',
        '/positions',
        '/positions/create',
        '/positions/update/:position_id',
        '/notifications',
        '/logs',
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

                                <PrivateRoute exact path={privateRoutes}
                                    component={props => (
                                        <div className="flex h-screen bg-gray-100 overflow-x-hidden">
                                            <SideBar title={
                                                <Link to="/meetings">
                                                    <img src={logo} alt="Logo" className="inline-block mr-3" width="36" height="32" />
                                                    {title}
                                                </Link>
                                            }>
                                                <Navigation/>
                                            </SideBar>

                                            <div className="flex flex-col flex-1 overflow-x-hidden w-full">
                                                {/* Header */}
                                                <Header {...props} fixed={true} title={title}>
                                                    <Navigation/>
                                                </Header>

                                                {/* Body */}
                                                <main className="h-full overflow-x-hidden overflow-y-auto px-5 py-10 md:px-10 lg:px-20" id="mainContainer">
                                                    <Switch>
                                                        <PrivateRoute exact path="/account-settings" component={AccountSettings}/>
                                                        <PrivateRoute exact path="/account-settings/update-profile" component={UpdateProfile}/>
                                                        <PrivateRoute exact path="/account-settings/change-password" component={ChangePassword}/>
                                                        <PrivateRoute exact path="/notifications" component={Notifications}/>
                                                        <PrivateRoute exact path="/meetings" component={Meetings}/>
                                                        <PrivateRoute exact path="/meetings/create" component={MeetingForm}/>
                                                        <PrivateRoute exact path="/meetings/update/:meeting_id" component={MeetingForm}/>
                                                        <PrivateRoute exact path="/meetings/:meeting_id" component={Room} />
                                                        <PrivateRoute exact path="/meetings/:meeting_id/transcript" component={Transcript} />
                                                        <PrivateRoute exact path="/meetings/:meeting_id/minutes" component={Minutes} />
                                                        <PrivateRoute exact path="/meetings/:meeting_id/minutes/download" component={MinutesDownload} />
                                                        <PrivateRoute exact path="/meetings/:meeting_id/topics/create" component={TopicForm} />
                                                        <PrivateRoute exact path="/meetings/:meeting_id/topics/update/:topic_id" component={TopicForm} />
                                                        <PrivateRoute exact path="/users" component={Users} roles={[1]}/>
                                                        <PrivateRoute exact path="/users/create" component={UserForm} roles={[1]}/>
                                                        <PrivateRoute exact path="/users/update/:user_id" component={UserForm} roles={[1]}/>
                                                        <PrivateRoute exact path="/regions" component={Regions} roles={[1]}/>
                                                        <PrivateRoute exact path="/regions/create" component={RegionForm} roles={[1]}/>
                                                        <PrivateRoute exact path="/regions/update/:region_id" component={RegionForm} roles={[1]}/>
                                                        <PrivateRoute exact path="/offices" component={Offices} roles={[1]}/>
                                                        <PrivateRoute exact path="/offices/create" component={OfficeForm} roles={[1]}/>
                                                        <PrivateRoute exact path="/offices/update/:office_id" component={OfficeForm} roles={[1]}/>
                                                        <PrivateRoute exact path="/positions" component={Positions} roles={[1]}/>
                                                        <PrivateRoute exact path="/positions/create" component={PositionForm} roles={[1]}/>
                                                        <PrivateRoute exact path="/positions/update/:position_id" component={PositionForm} roles={[1]}/>
                                                        <PrivateRoute exact path="/logs" component={Logs} roles={[1]}/>
                                                    </Switch>
                                                </main>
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
