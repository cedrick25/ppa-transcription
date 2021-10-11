import { useState, useContext, useEffect } from 'react';
import { Redirect, useLocation } from 'react-router-dom';
import { useMutation } from 'react-query';
import axios from 'axios';
import classnames from 'classnames';
import jwt_decode from 'jwt-decode';
import { useTimer } from 'react-timer-hook';
import ReverseMd5 from 'reverse-md5';

import { AuthContext } from '../../contexts/AuthContext';
import { setCurrentUser } from '../../actions/AuthActions';
import setAuthToken from '../../utils/setAuthToken';
import generateOtp from '../../utils/generateOtp';

import Alert from '../partials/Alert';

import logo from '../../assets/images/logo.png';
import bg from '../../assets/images/login-bg.jpg';

const Login = ({ history }) => {
    const query = new URLSearchParams(useLocation().search);
    const key = query.get('key');
    const rev = ReverseMd5({
        lettersUpper: false,
        lettersLower: true,
        numbers: true,
        special: false,
        whitespace: true,
        maxLen: 12,
    });

    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const [errors, setErrors] = useState([]);

    const otpLength = 4;
    const otpExpiration = 300;
    const time = new Date();
    const expiryTimestamp = time.setSeconds(time.getSeconds() + otpExpiration);

    const [resendEnabled, setResendEnabled] = useState(false);

    const {
        minutes,
        seconds,
        restart: restartTimer,
    } = useTimer({
        expiryTimestamp,
        autoStart: true,
        onExpire: () => setResendEnabled(true)
    });

    const [otp, setOtp] = useState();
    const [otpValidation, setOtpValidation] = useState('');
    const [onOtp, setOnOtp] = useState(false);

    const [auth, authDispatch] = useContext(AuthContext);
    const [user, setUser] = useState([]);

    // useEffect(() => {
    //     setOtp(generateOtp(otpLength));
    // }, []);

    const onFormSubmit = e => {
        e.preventDefault();

        // Send request to API
        validateForm(() => signIn.mutate({
            email_address: email,
            password
        }));
    };

    const validateOtp = e => {
        e.preventDefault();

        if (!otpValidation) {
            setErrors(['OTP is required']);
        } else if (otpValidation !== otp) {
            setErrors(['Invalid OTP']);
        } else {
            const { token, dispatch } = user;

            setAuthToken(token);
            setCurrentUser(authDispatch, dispatch);

            history.replace('/meetings');
        }
    };

    const onChange = (e, callback) => {
        // Do not accept spaces
        if (e.currentTarget.value.includes(' '))
            e.currentTarget.value = e.currentTarget.value.replace(/\s/g, '');

        callback(e.target.value);
    };

    const sendOTPToEmail = useMutation(emailParams => axios.post('/Email/email', emailParams), {
        onSuccess: (response) => {
            const time = new Date();

            time.setSeconds(time.getSeconds() + otpExpiration);
            restartTimer(time);
            setResendEnabled(false);

            console.log(response);
        },
        onError: (error) => {
            const { message } = error.response.data;

            setErrors(Array.isArray(message) ? message : [message]);
        },
    });

    const resendOtp = () => resendEnabled && setOtp(generateOtp(otpLength));

    useEffect(() => {
        if (typeof otp !== 'undefined') {
            const emailParams = {
                message_TO: email,
                message_CONTENT: `Your OTP is ${otp}`,
            };

            sendOTPToEmail.mutate(emailParams);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [otp]);

    useEffect(() => {
        if (key) {
            const credentials = key.split('.');

            if (credentials.length === 2) {
                signIn.mutate({
                    email_address: credentials[0],
                    password: credentials[1],
                    encrypted: true,
                });
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const signIn = useMutation(userCredentials => axios.post('/User_accounts/login', userCredentials), {
        onSuccess: (response) => {
            const { token, email } = response.data.payload;
            const {
                user_account_id: id,
                user_type_id: user_type,
                first_name,
                last_name,
            } = jwt_decode(token);

            setUser({
                token,
                dispatch: {
                    id,
                    email,
                    user_type,
                    first_name,
                    last_name,
                }
            });

            setOnOtp(true);
            setOtp(generateOtp(otpLength));

            // setAuthToken(token);
            // setCurrentUser(authDispatch, {
            //     id,
            //     email,
            //     user_type,
            //     first_name,
            //     last_name,
            // });

            // history.replace('/meetings');
        },
        onError: (error) => {
            const { message } = error.response.data;

            setErrors(Array.isArray(message) ? message : [message]);
        },
    });

    const validateForm = callback => {
        let validationErrors = [];

        if (!email) validationErrors.push('Email is required');
        if (!password) validationErrors.push('Password is required');

        setErrors(validationErrors);

        if (!validationErrors.length > 0 && callback !== undefined) {
            callback();
        }
    };

    return (
        auth.user
            ? <Redirect to='/meetings' />
            : <>
                <header className="z-50 py-4 bg-white shadow-sm fixed w-full">
                    <div className="container px-0 xl:px-28">
                        <div className="flex flex-nowrap px-4 md:px-5 items-center">
                            <img src={logo} alt="Logo" className="w-16 h-16 my-auto" />
                            <div className="flex flex-col justify-center pl-5">
                                <h1 className="text-xs text-black font-semibold uppercase">Republic of the Philippines</h1>
                                <h1 className="text-xs text-black font-semibold uppercase">Department of Justice</h1>
                                <h1 className="text-md text-black font-semibold uppercase">Parole and Probation Administration</h1>
                            </div>
                        </div>
                    </div>
                </header>
                <main className="min-h-screen bg-gray-100 flex flex-col justify-center items-center md:items-start py-5 bg-cover bg-no-repeat bg-center" style={{ backgroundImage: `url(${bg})` }}>
                    {/* <main className="min-h-screen flex flex-col justify-center py-5 bg-gradient-to-r from-blue-400 via-light-blue-300 to-light-blue-200 pt-20"> */}
                    <div className="mt-36 mb-20">
                        {/* <div className="w-11/12 sm:w-120 mx-auto bg-warm-gray-300 shadow-md rounded-t-md px-7 py-5 flex"> */}
                        <div className="w-full sm:w-120 mx-auto md:mx-40 bg-white shadow-md rounded-md px-7 pt-10 flex flex-col items-stretch">
                            <div className="flex-grow flex flex-col justify-center text-center">
                                <h1 className="text-3xl text-gray-700 font-semibold leading-10">Report Collaboration</h1>
                                <h1 className="text-3xl text-gray-700 font-semibold leading-10">Transcription System</h1>
                                {/* <h1 className="text-3xl text-gray-700 font-semibold leading-10">{otp}</h1> */}
                            </div>
                            <div className="flex flex-row justify-center items-center">
                                <div className="pt-5 px-5 md:px-14 pb-14 w-full">
                                    {(errors.length > 0) && <Alert type="error" title="Error" className="mt-5 rounded-md" showIcon={false}>{errors.map(err => <p className="mb-1" key={err}>{err.charAt(0).toUpperCase() + err.slice(1)}</p>)}</Alert>}

                                    {
                                        !onOtp
                                            ?
                                            <form className="mt-5 text-left" onSubmit={onFormSubmit}>
                                                <label htmlFor="email" className="text-sm">Email</label>
                                                <input type="email"
                                                    className="text-black bg-gray-100 relative w-full border-0 placeholder-gray-400 rounded px-3 py-2 mt-2 ease-linear transition-all duration-150 shadow focus:outline-none focus:ring"
                                                    id="email"
                                                    name="email"
                                                    placeholder="user@probation.gov.ph"
                                                    autoComplete="off"
                                                    autoCapitalize="off"
                                                    onChange={e => onChange(e, setEmail)}
                                                    required
                                                />

                                                <div className="relative mt-5">
                                                    <label htmlFor="password" className="text-sm">Password</label>
                                                    <input type="password"
                                                        className="text-black bg-gray-100 relative w-full border-0 placeholder-gray-400 rounded px-3 py-2 mt-2 ease-linear transition-all duration-150 shadow focus:outline-none focus:ring"
                                                        id="password"
                                                        name="password"
                                                        placeholder="***************"
                                                        autoComplete="off"
                                                        autoCapitalize="off"
                                                        onChange={e => onChange(e, setPassword)}
                                                        required
                                                    />
                                                </div>

                                                <button type="submit" className="w-full py-2 mt-6 font-medium text-white bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600">
                                                    {!signIn.isLoading ? 'Log in' : 'Loading...'}
                                                </button>
                                            </form>
                                            :
                                            <form className="mt-5 text-left" onSubmit={validateOtp}>
                                                <div className="flex justify-between">
                                                    <label htmlFor="otp_validation" className="text-sm">Enter OTP</label>
                                                    <button
                                                        type="button"
                                                        className={classnames({
                                                            'text-gray-500 cursor-not-allowed': !resendEnabled,
                                                            'text-black hover:text-blue-500': resendEnabled,
                                                        }, 'text-sm')}
                                                        onClick={resendOtp}
                                                    >Resend {!resendEnabled ? `in ${('0' + minutes).slice(-2)}:${('0' + seconds).slice(-2)}` : 'OTP'}</button>
                                                </div>
                                                <input type="text"
                                                    className="text-black bg-gray-100 relative w-full border-0 placeholder-gray-400 rounded px-3 py-2 mt-2 ease-linear transition-all duration-150 shadow focus:outline-none focus:ring"
                                                    id="otp_validation"
                                                    name="otp_validation"
                                                    value={otpValidation}
                                                    maxLength={otpLength}
                                                    autoComplete="off"
                                                    autoCapitalize="off"
                                                    onChange={e => onChange(e, setOtpValidation)}
                                                    required
                                                />

                                                <button type="submit" className="w-full py-2 mt-6 font-medium text-white bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600">Submit</button>
                                            </form>
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </>
    );
};

export default Login;