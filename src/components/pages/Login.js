import { useState, useContext } from 'react';
import { Redirect, Link } from 'react-router-dom';
import { useMutation } from 'react-query';
import axios from 'axios';

import { AuthContext } from '../../contexts/AuthContext';
import { setCurrentUser } from '../../actions/AuthActions';
import setAuthToken from '../../utils/setAuthToken';

import Alert from '../partials/Alert';

import usernameIcon from '../../assets/images/username.svg';
import passwordIcon from '../../assets/images/password.svg';

const Login = ({ history }) => {
    const [username, setUsername] = useState();
    const [password, setPassword] = useState();
    const [errors, setErrors] = useState([]);

    const [auth, authDispatch] = useContext(AuthContext);

    const onFormSubmit = e => {
        e.preventDefault();

        // Send request to API
        validateForm(() => signIn.mutate({ username, password }));
    };

    const onChange = (e, callback) => {
        // Do not accept spaces
        if (e.currentTarget.value.includes(' '))
            e.currentTarget.value = e.currentTarget.value.replace(/\s/g, '');

        callback(e.target.value);
    };

    const signIn = useMutation(userCredentials => axios.post('/api/auth/signin', userCredentials), {
        onSuccess: (response) => {
            const { token, username } = response.data;

            setAuthToken(token);
            setCurrentUser(authDispatch, username);

            history.replace('/dashboard');
        },
        onError: (error) => {
            const { message } = error.response.data;

            setErrors(Array.isArray(message) ? message : [message]);
        },
    });

    const validateForm = callback => {
        let validationErrors = [];

        if (!username) validationErrors.push('Username is required');
        if (!password) validationErrors.push('Password is required');

        setErrors(validationErrors);

        if (!validationErrors.length > 0 && callback !== undefined) {
            callback();
        }
    };

    return (
        auth.user
            ? <Redirect to='/dashboard' />
            : <main className="min-h-screen bg-gray-400 dark:bg-gray-900 flex">
                <div className="w-full md:w-7/12 lg:w-5/12 xl:w-4/12 mx-auto bg-white dark:bg-gray-800 flex flex-row justify-center items-center">
                    <div className="p-10 w-full md:w-10/12">
                        <h1 className="text-2xl text-warm-gray-500 dark:text-gray-300 mb-5">Transcription Portal</h1>

                        {(errors.length > 0) && <Alert type="error" title="Error">{errors.map(err => <p className="mb-1" key={err}>{err.charAt(0).toUpperCase() + err.slice(1)}</p>)}</Alert>}

                        <form className="pt-10 text-left" onSubmit={onFormSubmit}>
                            <div className="relative">
                                <div className="absolute flex border-2 border-transparent left-0 top-0 h-full w-12">
                                    <label htmlFor="username" className="flex items-center justify-center rounded-tl-full rounded-bl-full z-10 bg-white dark:bg-gray-800 h-full w-full">
                                        <img src={usernameIcon} alt="Username Icon" width="15" height="15" />
                                    </label>
                                </div>

                                <input type="text"
                                    className="text-sm sm:text-base text-black dark:text-white bg-transparent relative w-full border-2 border-warm-gray-400 placeholder-gray-400 focus:border-gt-blue-300 focus:outline-none py-3 pr-3 pl-12"
                                    id="username"
                                    name="username"
                                    placeholder="username"
                                    autoComplete="off"
                                    autoCapitalize="off"
                                    onChange={e => onChange(e, setUsername)}
                                />
                            </div>

                            <div className="relative mt-5">
                                <div className="absolute flex border-2 border-transparent left-0 top-0 h-full w-12">
                                    <label htmlFor="password" className="flex items-center justify-center rounded-tl-full rounded-bl-full z-10 bg-white dark:bg-gray-800 h-full w-full">
                                        <img src={passwordIcon} alt="Password Icon" width="15" height="15" />
                                    </label>
                                </div>

                                <input type="password"
                                    className="text-sm sm:text-base text-black dark:text-white bg-transparent relative w-full border-2 border-warm-gray-400 placeholder-gray-400 focus:border-gt-blue-300 focus:outline-none py-3 pr-3 pl-12"
                                    id="password"
                                    name="password"
                                    placeholder="password"
                                    autoComplete="off"
                                    autoCapitalize="off"
                                    onChange={e => onChange(e, setPassword)}
                                />
                            </div>

                            <button type="submit" className="w-full py-3 mt-6 font-medium text-white bg-gt-blue-400 focus:outline-none hover:bg-gt-blue-500">
                                {!signIn.isLoading ? 'Log in' : 'Loading...'}
                            </button>

                            <Link to="/forgot-password" className="block mt-5 font-medium text-gt-blue-400 dark:text-white hover:text-gt-blue-500 dark:hover:text-warm-gray-300">
                                Forgot Password?
                            </Link>
                        </form>
                    </div>
                </div>
            </main>
    );
};

export default Login;