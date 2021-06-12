import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useInput } from '../../hooks/input-hook';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import classnames from 'classnames';
import dayjs from 'dayjs';
import Alert from '../partials/Alert';
import Select from 'react-select';
import makeAnimated from 'react-select/animated';

const MeetingForm = () => {
    const { meeting_id } = useParams();
    const operation = !meeting_id ? 'Create' : 'Update';

    const animatedComponents = makeAnimated();

    const options = [
        { value: '1', label: 'John Doe' },
        { value: '2', label: 'Jon Snow' },
        { value: '3', label: 'Lexi Lore' }
    ]

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');
    const [isPrivate, setIsPrivate] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(true);

    const { value: meetingName, bind: bindMeetingName, setValue: setMeetingName, reset: resetMeetingName } = useInput('');
    const { value: scheduleDate, bind: bindScheduleDate, setValue: setScheduleDate, reset: resetScheduleDate } = useInput('');
    const { value: scheduleStart, bind: bindScheduleStart, setValue: setScheduleStart, reset: resetScheduleStart } = useInput('');
    const { value: scheduleEnd, bind: bindScheduleEnd, setValue: setScheduleEnd, reset: resetScheduleEnd } = useInput('');
    const { value: password, bind: bindPassword, setValue: setPassword, reset: resetPassword } = useInput('');
    const { value: recipients, setValue: setRecipients } = useInput([]);

    const users = useQuery('users', () => axios.get('/User_accounts/get'));

    useQuery('user', () => axios.get(`/Meetings/get/meeting_id/${meeting_id}`), {
        enabled: typeof meeting_id !== 'undefined',
        onSuccess: response => {
            const {
                meeting_name: meetingName,
                schedule_date: scheduleDate,
                schedule_start: scheduleStart,
                schedule_end: scheduleEnd,
                M_PASSWORD: password,
            } = response.data.payload;

            setMeetingName(meetingName);
            setScheduleDate(scheduleDate);
            setScheduleStart(scheduleStart);
            setScheduleEnd(scheduleEnd);
            setPassword(password);
        },
    });

    const onFormSubmit = e => {
        e.preventDefault();

        const fields = {
            meeting_name: meetingName,
            schedule_date: scheduleDate,
            schedule_start: scheduleStart,
            schedule_end: scheduleEnd,
            meeting_password: password,
            recipients,
        };

        // Send request to API
        validateForm(() => !meeting_id
            ? insertuser.mutate({ ...fields })
            : updateUser.mutate({
                user_account_id: meeting_id,
                ...fields
            })
        );
    };

    const insertuser = useMutation(userData => axios.post('/Meetings/create', userData), {
        onSuccess: () => {
            setStatus('Success');
            setMessage('Meeting Created!');
            resetMeetingName(meetingName);
            resetScheduleDate(scheduleDate);
            resetScheduleStart(scheduleStart);
            resetScheduleEnd(scheduleEnd);
            resetPassword(password);
        },
        onError: error => {
            const { errors, message } = error.response.data;

            setStatus('Error');
            setMessage(errors
                ? Object.values(errors)
                : [message]
            );
        },
    });

    const updateUser = useMutation(userData => axios.post('/Meetings/update', userData), {
        onSuccess: () => {
            setStatus('Success');
            setMessage('Meeting Updated!');
        },
        onError: error => {
            const { errors, message } = error.response.data;

            setStatus('Error');
            setMessage(errors
                ? Object.values(errors)
                : [message]
            );
        },
    });

    const validateForm = callback => {
        const validationErrors = {};

        if (!meetingName) validationErrors.meetingName = 'Meeting Name is required';
        if (!scheduleDate) validationErrors.scheduleDate = 'Schedule Date is required';
        if (!scheduleStart) validationErrors.scheduleStart = 'Schedule Start is required';
        if (!scheduleEnd) validationErrors.scheduleEnd = 'Schedule End is required';
        if (isPrivate && !password) validationErrors.password = 'Password is required';

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    return (
        <div>
            <h1 className="text-gray-700 text-xl font-bold uppercase mb-5">{operation + ' Meeting'}</h1>

            <form action="" onSubmit={onFormSubmit}>
                <div className="w-full md:w-9/12 lg:w-7/12 flex flex-col text-sm">
                    {message && <Alert type={status.toLocaleLowerCase()} title={status} showIcon={false}>{message}</Alert>}
                    <div className="flex space-x-5">
                        <div className="w-full flex flex-col space-y-2 mt-3">
                            <label htmlFor="meeting_name" className="font-semibold text-gray-500">Meeting Name</label>
                            <input type="text"
                                id="meeting_name"
                                name="meeting_name"
                                className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                    'border-red-400 outline-none shadow-none': errors.meetingName
                                })}
                                {...bindMeetingName}
                                placeholder="Juan"
                                autoComplete="off"
                                autoCapitalize="off"
                                required
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.meetingName}</p>
                        </div>
                    </div>
                    <div className="md:flex md:space-x-5">
                        <div className="w-full md:w-1/3 flex flex-col space-y-2 mt-3">
                            <label htmlFor="schedule_date" className="font-semibold text-gray-500">Schedule Date</label>
                            <input type="date"
                                id="schedule_date"
                                name="schedule_date"
                                className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                    'border-red-400 outline-none shadow-none': errors.scheduleDate
                                })}
                                {...bindScheduleDate}
                                autoComplete="off"
                                min={dayjs().format('YYYY-MM-DD')}
                                required
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.scheduleDate}</p>
                        </div>
                        <div className="w-full md:w-1/3 flex flex-col space-y-2 mt-3">
                            <label htmlFor="schedule_start" className="font-semibold text-gray-500">Start Time</label>
                            <input type="time"
                                id="schedule_start"
                                name="schedule_start"
                                className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                    'border-red-400 outline-none shadow-none': errors.scheduleStart
                                })}
                                {...bindScheduleStart}
                                autoComplete="off"
                                min={dayjs().format('H:mm')}
                                required
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.scheduleStart}</p>
                        </div>
                        <div className="w-full md:w-1/3 flex flex-col space-y-2 mt-3">
                            <label htmlFor="schedule_end" className="font-semibold text-gray-500">End Time</label>
                            <input type="time"
                                id="schedule_end"
                                name="schedule_end"
                                className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2 shadow focus:outline-none focus:border-light-blue-400 focus:shadow-none disabled:bg-gray-200', {
                                    'border-red-400 outline-none shadow-none': errors.scheduleEnd,
                                    'border-gray-200': !scheduleStart,
                                })}

                                {...bindScheduleEnd}
                                autoComplete="off"
                                min={scheduleStart}
                                required
                                disabled={!scheduleStart}
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.scheduleEnd}</p>
                        </div>
                    </div>
                    <div className="md:flex">
                        <div className="w-full md:w-1/3 flex flex-col space-y-2 mt-3 mb-2 md:pr-3">
                            <label htmlFor="accesibility" className="font-semibold text-gray-500">Accessibility</label>
                            <div className="bg-white text-gray-500 leading-none shadow rounded-md inline-flex p-1">
                                <button type="button"
                                    name="accessiblity"
                                    onClick={() => setIsPrivate(false)}
                                    className={classnames('w-1/2 inline-flex justify-center items-center transition-colors duration-100 ease-in focus:outline-none rounded-md px-3 py-2', {
                                        'bg-light-blue-500 text-white': !isPrivate
                                    })}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2H7V7a3 3 0 015.905-.75 1 1 0 001.937-.5A5.002 5.002 0 0010 2z" />
                                    </svg>
                                    Public
                                </button>
                                <button type="button"
                                    name="accessiblity"
                                    onClick={() => setIsPrivate(true)}
                                    className={classnames('w-1/2 inline-flex justify-center items-center transition-colors duration-100 ease-in focus:outline-none rounded-md px-3 py-2', {
                                        'bg-light-blue-500 text-white': isPrivate
                                    })}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                    </svg>
                                    Private
                                </button>
                            </div>
                        </div>

                        {
                            isPrivate
                            && <div className="w-full md:w-2/3 flex flex-col space-y-2 mt-3 md:pl-2">
                                <label htmlFor="password" className="font-semibold text-gray-500">Password</label>
                                <div className="flex group text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2 ease-linear transition-all duration-20 shadow focus-within:border-light-blue-400 focus-within:text-light-blue-400 focus-within:shadow-none">
                                    <input type={isPasswordVisible ? 'text' : 'password'}
                                        id="password"
                                        name="password"
                                        className="mr-2 focus:outline-none flex-grow text-gray-900"
                                        {...bindPassword}
                                        placeholder="***************"
                                        autoComplete="off"
                                        autoCapitalize="off"
                                        minLength="3"
                                        required
                                    />
                                    <button type="button" aria-label="Toggle Password" className="focus:outline-none" onClick={() => setIsPasswordVisible(!isPasswordVisible)}>
                                        {
                                            isPasswordVisible
                                            ? <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                                            <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
                                          </svg>
                                            : <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                                            <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                                        </svg>
                                        }
                                        
                                    </button>
                                </div>
                                <p className="text-red-500 text-xs font-semibold">{errors.password}</p>
                            </div>
                        }
                    </div>

                    {
                        isPrivate
                        &&
                        <div className="flex space-x-5">
                            <div className="w-full flex flex-col space-y-2 mt-3">
                                <label htmlFor="recipients" className="font-semibold text-gray-500">Send Notification</label>

                                <Select
                                    closeMenuOnSelect={false}
                                    components={animatedComponents}
                                    isMulti
                                    options={users.data?.data?.payload?.map(user => ({ value: user.user_account_id, label: `${user.first_name} ${user.last_name}`}))}
                                    className="rounded-md shadow"
                                    isDisabled={users.isLoading}
                                    value={recipients}
                                    onChange={setRecipients}
                                    styles={{
                                        control: (styles, state) => ({
                                            ...styles,
                                            borderWidth: '2px',
                                            borderStyle: 'solid',
                                            borderColor: state.isFocused ? '#38BDF8' : 'white',
                                            borderRadius: '0.375rem',
                                            boxShadow: 'none',
                                            padding: '0 0.125rem',
                                            ':hover': {
                                                borderColor: state.isFocused ? '#38BDF8' : 'white',
                                            },
                                        }),
                                        multiValue: (styles) => ({
                                            ...styles,
                                            backgroundColor: '#0EA5E9',
                                            borderRadius: '0.375rem',
                                        }),
                                        multiValueLabel: (styles) => ({
                                            ...styles,
                                            color: 'white',
                                        }),
                                        multiValueRemove: (styles, { data }) => ({
                                            ...styles,
                                            borderRadius: '0.375rem',
                                            color: 'white',
                                            ':hover': {
                                                backgroundColor: '#38BDF8',
                                                cursor: 'pointer'
                                            },
                                        }),
                                    }}
                                />
                                <p className="text-red-500 text-xs font-semibold">{errors.meetingName}</p>
                            </div>
                        </div>
                    }

                    <div className="flex space-x-5 justify-end">
                        <div className="w-full md:w-4/12 lg:w-3/12">
                            <button type="submit" className="w-full py-2 mt-6 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none" onClick={() => setMessage('')}>
                                {operation}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div >
    );
};

export default MeetingForm;