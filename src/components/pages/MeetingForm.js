import { useState, useContext, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useInput } from '../../hooks/input-hook';
import { AuthContext } from '../../contexts/AuthContext';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import classnames from 'classnames';
import dayjs from 'dayjs';
import Select from 'react-select';
import makeAnimated from 'react-select/animated';

import Alert from '../partials/Alert';
import LockOpenIcon from '../partials/icons/LockOpen';
import LockClosedIcon from '../partials/icons/LockClosed';
import EyeIcon from '../partials/icons/Eye';
import EyeOffIcon from '../partials/icons/EyeOff';

const MeetingForm = ({ history }) => {
    const { meeting_id } = useParams();
    const operation = !meeting_id ? 'Create' : 'Update';
    const [auth,] = useContext(AuthContext);

    const animatedComponents = makeAnimated();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');
    const [isPrivate, setIsPrivate] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(true);
    const [isClosed, setIsClosed] = useState(false);
    const [isScheduleDisabled, setIsScheduleDisabled] = useState(meeting_id);

    const [host, setHost] = useState();

    const { value: meetingName, bind: bindMeetingName, setValue: setMeetingName, reset: resetMeetingName } = useInput('');
    const { value: scheduleDate, bind: bindScheduleDate, setValue: setScheduleDate, reset: resetScheduleDate } = useInput('');
    const { value: scheduleStart, bind: bindScheduleStart, setValue: setScheduleStart, reset: resetScheduleStart } = useInput('');
    const { value: scheduleEnd, bind: bindScheduleEnd, setValue: setScheduleEnd, reset: resetScheduleEnd } = useInput('');
    const { value: password, bind: bindPassword, setValue: setPassword, reset: resetPassword } = useInput('');
    const { value: recipients, setValue: setRecipients, reset: resetRecipients } = useInput([]);

    const users = useQuery('users', () => axios.get('/User_accounts/get'));

    useEffect(() => {
        if (typeof host !== 'undefined' && (auth.user.user_type !== '1' && auth.user.id !== host)) history.replace('/meetings');

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [host]);

    useQuery('meeting_details', () => axios.get(`/Meetings/get/meeting_id/${meeting_id}`), {
        enabled: typeof meeting_id !== 'undefined',
        retry: false,
        onSuccess: response => {
            const {
                user_account_id: host,
                meeting_name: meetingName,
                schedule_date: scheduleDate,
                schedule_start: scheduleStart,
                schedule_end: scheduleEnd,
                meeting_password: password,
                closed_at: isClosed,
            } = response.data.payload;

            setHost(host);
            setMeetingName(meetingName);
            setScheduleDate(scheduleDate);
            setScheduleStart(scheduleStart);
            setScheduleEnd(scheduleEnd);
            setIsPrivate(password !== '');
            setPassword(password);
            setIsClosed(isClosed ? true : false);
        },
        onError: () => history.replace('/meetings'),
    });

    const validateForm = callback => {
        const validationErrors = {};

        if (!meetingName) validationErrors.meetingName = 'Meeting Name is required';
        if (!isScheduleDisabled && !scheduleDate) validationErrors.scheduleDate = 'Schedule Date is required';
        if (!isScheduleDisabled && !scheduleStart) validationErrors.scheduleStart = 'Schedule Start is required';
        if (!isScheduleDisabled && !scheduleEnd) validationErrors.scheduleEnd = 'Schedule End is required';
        if (isPrivate && !password) validationErrors.password = 'Password is required';

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const createMeeting = useMutation(data => axios.post('/Meetings/create', data), {
        onSuccess: () => {
            setStatus('Success');
            setMessage('Meeting Created!');
            resetMeetingName();
            resetScheduleDate();
            resetScheduleStart();
            resetScheduleEnd();
            resetPassword();
            resetRecipients();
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

    const updateMeeting = useMutation(data => axios.post('/Meetings/update', data), {
        onSuccess: () => {
            setStatus('Success');
            setMessage('Meeting Updated!');
            resetRecipients();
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

        if (isScheduleDisabled) {
            delete fields.schedule_date;
            delete fields.schedule_start;
            delete fields.schedule_end;
        }

        if (!isPrivate) {
            fields.meeting_password = '';
        }

        // Send request to API
        validateForm(() => !meeting_id
            ? createMeeting.mutate({ ...fields })
            : updateMeeting.mutate({
                meeting_id,
                ...fields
            })
        );
    };

    return (
        <div>
            <h1 className="text-gray-700 text-xl font-bold uppercase mb-5">{operation + ' Meeting'}</h1>

            <form action="" onSubmit={onFormSubmit}>
                <div className="w-full md:w-9/12 lg:w-7/12 flex flex-col text-sm">
                    {
                        message && <Alert type={status.toLocaleLowerCase()} title={status} showIcon={false}>
                            {
                                message instanceof Array
                                    ? message.map(m => <p>{m}</p>)
                                    : message
                            }
                        </Alert>
                    }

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
                                placeholder="Sprint Planning"
                                autoComplete="off"
                                autoCapitalize="off"
                                required
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.meetingName}</p>
                        </div>
                    </div>

                    {
                        !isClosed
                        && <>
                            <div className="md:flex md:space-x-5">
                                <div className="w-full md:w-1/3 flex flex-col space-y-2 mt-3">
                                    <label htmlFor="schedule_date" className="font-semibold text-gray-500">Schedule Date</label>
                                    <input type="date"
                                        id="schedule_date"
                                        name="schedule_date"
                                        className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2 shadow focus:outline-none focus:border-light-blue-400 focus:shadow-none disabled:bg-gray-200 disabled:cursor-not-allowed', {
                                            'border-red-400 outline-none shadow-none': errors.scheduleDate,
                                            'border-gray-200 cursor-not-allowed': isScheduleDisabled,
                                        })}
                                        {...bindScheduleDate}
                                        autoComplete="off"
                                        min={!isScheduleDisabled ? dayjs().format('YYYY-MM-DD') : null}
                                        required
                                        disabled={isScheduleDisabled}
                                    />
                                    <p className="text-red-500 text-xs font-semibold">{errors.scheduleDate}</p>
                                </div>
                                <div className="w-full md:w-1/3 flex flex-col space-y-2 mt-3">
                                    <label htmlFor="schedule_start" className="font-semibold text-gray-500">Start Time</label>
                                    <input type="time"
                                        id="schedule_start"
                                        name="schedule_start"
                                        className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2 shadow focus:outline-none focus:border-light-blue-400 focus:shadow-none disabled:bg-gray-200 disabled:cursor-not-allowed', {
                                            'border-red-400 outline-none shadow-none': errors.scheduleStart,
                                            'border-gray-200 cursor-not-allowed': isScheduleDisabled,
                                        })}
                                        {...bindScheduleStart}
                                        autoComplete="off"
                                        min={!isScheduleDisabled ? (scheduleDate === dayjs().format('YYYY-MM-DD') ? dayjs().format('H:mm') : null) : null}
                                        required
                                        disabled={isScheduleDisabled}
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
                                            'border-gray-200 cursor-not-allowed': isScheduleDisabled || !scheduleStart,
                                        })}

                                        {...bindScheduleEnd}
                                        autoComplete="off"
                                        min={scheduleStart}
                                        required
                                        disabled={isScheduleDisabled || !scheduleStart}
                                    />
                                    <p className="text-red-500 text-xs font-semibold">{errors.scheduleEnd}</p>
                                    {
                                        operation === 'Update' && (
                                            isScheduleDisabled
                                                ? <button type="button" onClick={() => setIsScheduleDisabled(false)} className="text-blue-500 hover:text-blue-400 text-xs font-semibold text-right focus:outline-none">Reschedule</button>
                                                : <button type="button" onClick={() => setIsScheduleDisabled(true)} className="text-red-500 hover:text-red-400 text-xs font-semibold text-right focus:outline-none">Cancel</button>
                                        )
                                    }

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
                                            <LockOpenIcon className="h-4 w-4 mr-1" />
                                            Public
                                        </button>
                                        <button type="button"
                                            name="accessiblity"
                                            onClick={() => setIsPrivate(true)}
                                            className={classnames('w-1/2 inline-flex justify-center items-center transition-colors duration-100 ease-in focus:outline-none rounded-md px-3 py-2', {
                                                'bg-light-blue-500 text-white': isPrivate
                                            })}
                                        >
                                            <LockClosedIcon className="h-4 w-4 mr-1" />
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
                                                        ? <EyeIcon className="h-4 w-4" />
                                                        : <EyeOffIcon className="h-4 w-4" />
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
                                        <label htmlFor="recipients" className="font-semibold text-gray-500">Invite Users</label>

                                        <Select
                                            closeMenuOnSelect={false}
                                            components={animatedComponents}
                                            isMulti
                                            options={users.data?.data?.payload?.map(user => ({ value: user.user_account_id, label: `${user.first_name} ${user.last_name}` }))}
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
                                        <small className="text-gray-600">* Users selected above will receive notifcations containing the meeting password.</small>
                                        <p className="text-red-500 text-xs font-semibold">{errors.meetingName}</p>
                                    </div>
                                </div>
                            }
                        </>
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