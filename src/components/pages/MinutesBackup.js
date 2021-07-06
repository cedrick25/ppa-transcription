import { useState, useContext, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useInput } from '../../hooks/input-hook';
import { AuthContext } from '../../contexts/AuthContext';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import classnames from 'classnames';
import Select from 'react-select';
import makeAnimated from 'react-select/animated';

import Alert from '../partials/Alert';
import { EditorState } from 'draft-js';
import { Editor } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';

const Minutes = ({ history }) => {
    const { meeting_id } = useParams();
    const meeting = useQuery('meeting', () => axios.get(`/Meetings/get/meeting_id/${meeting_id}`));
    const title = (meeting.isError || meeting.isError) ? 'Meeting' : meeting?.data?.data?.payload.meeting_name;
    const [auth,] = useContext(AuthContext);
    const [host, setHost] = useState();

    const animatedComponents = makeAnimated();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: meetingVenue, bind: bindMeetingVenue, setValue: setMeetingVenue, reset: resetMeetingVenue } = useInput('');
    const [preliminaries, setPreliminaries] = useState(() =>
        EditorState.createEmpty(),
    );
    const { value: authors, setValue: setAuthors } = useInput([]);
    const { value: reviewers, setValue: setReviewers } = useInput([]);
    const { value: approvers, setValue: setApprovers } = useInput([]);

    const users = useQuery('users', () => axios.get('/User_accounts/get'));

    useQuery('meeting_details', () => axios.get(`/Meetings/get/meeting_id/${meeting_id}`), {
        enabled: typeof meeting_id !== 'undefined',
        onSuccess: response => {
            const {
                user_account_id: host,
                meeting_venue: meetingVenue,
                closed_at: isClosed,
            } = response.data.payload;

            if (!isClosed) history.replace('/meetings')

            setHost(host);
            setMeetingVenue(meetingVenue);
        },
        onError: () => history.replace('/meetings'),
    });

    const validateForm = callback => {
        const validationErrors = {};

        if (!meetingVenue) validationErrors.meetingVenue = 'Meeting Venue is required';

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const createMeeting = useMutation(data => axios.post('/Meetings/create', data), {
        onSuccess: () => {
            setStatus('Success');
            setMessage('Meeting Created!');
            resetMeetingVenue();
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
            meeting_venue: meetingVenue,
            authors,
            reviewers,
            approvers,
        };

        // Send request to API
        validateForm(() => !meeting_id
            ? createMeeting.mutate({ ...fields })
            : updateMeeting.mutate({
                meeting_id,
                ...fields
            })
        );
    };

    useEffect(() => {
        if (typeof host !== 'undefined' && (auth.user.user_type !== '1' && auth.user.id !== host)) history.replace('/meetings');

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [host]);


    return (
        <div className="min-h-screen flex flex-col space-y-10">
            <div className="flex-grow-0 flex justify-between items-start">
                <div>
                    <h1 className="text-gray-700 text-xl font-bold uppercase">{title}</h1>
                    <p className="text-gray-500 text-sm font-semibold tracking-wide mt-1">Minutes of the Meeting</p>
                </div>
            </div>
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
                            <label htmlFor="meeting_venue" className="font-semibold text-gray-500">Meeting Venue</label>
                            <input type="text"
                                id="meeting_venue"
                                name="meeting_venue"
                                className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                    'border-red-400 outline-none shadow-none': errors.meetingVenue
                                })}
                                {...bindMeetingVenue}
                                placeholder="Orchid Garden Suites Manila"
                                autoComplete="off"
                                autoCapitalize="off"
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.meetingVenue}</p>
                        </div>
                    </div>

                    <div className="flex space-x-5">
                        <div className="w-full flex flex-col space-y-2 mt-3">
                            <label htmlFor="authors" className="font-semibold text-gray-500">Preliminaries</label>
                            {/* {preliminaries} */}
                            <div>
                                {/* <Editor
                                    editorState={preliminaries} 
                                    onEditorStateChange={setPreliminaries}
                                    toolbar={{
                                        options: ['inline', 'fontSize', 'fontFamily', 'list', 'textAlign', 'colorPicker', 'remove', 'history']
                                    }}
                                    toolbarClassName="rounded-md shadow"
                                    wrapperClassName=""
                                    editorClassName="text-gray-800 bg-white border-2 border-white placeholder-gray-400 rounded-md shadow focus:outline-none focus:border-light-blue-400 focus:shadow-none p-3 min-h-52 max-h-96"
                                    placeholder="Type something here"
                                /> */}
                            </div>
                            <p className="text-red-500 text-xs font-semibold">{errors.preliminaries}</p>
                        </div>
                    </div>

                    <div className="flex space-x-5">
                        <div className="w-full flex flex-col space-y-2 mt-3">
                            <label htmlFor="authors" className="font-semibold text-gray-500">Authors</label>

                            <Select
                                closeMenuOnSelect={false}
                                isRequired={true}
                                components={animatedComponents}
                                isMulti
                                options={users.data?.data?.payload?.map(user => ({ value: user.user_account_id, label: `${user.first_name} ${user.last_name}` }))}
                                className="rounded-md shadow"
                                isDisabled={users.isLoading}
                                value={authors}
                                onChange={setAuthors}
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
                            <p className="text-red-500 text-xs font-semibold">{errors.authors}</p>
                        </div>
                    </div>

                    <div className="flex space-x-5">
                        <div className="w-full flex flex-col space-y-2 mt-3">
                            <label htmlFor="reviewers" className="font-semibold text-gray-500">Reviewers</label>

                            <Select
                                closeMenuOnSelect={false}
                                isRequired={true}
                                components={animatedComponents}
                                isMulti
                                options={users.data?.data?.payload?.map(user => ({ value: user.user_account_id, label: `${user.first_name} ${user.last_name}` }))}
                                className="rounded-md shadow"
                                isDisabled={users.isLoading}
                                value={reviewers}
                                onChange={setReviewers}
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
                            <p className="text-red-500 text-xs font-semibold">{errors.reviewers}</p>
                        </div>
                    </div>

                    <div className="flex space-x-5">
                        <div className="w-full flex flex-col space-y-2 mt-3">
                            <label htmlFor="approvers" className="font-semibold text-gray-500">Approvers</label>

                            <Select
                                closeMenuOnSelect={false}
                                isRequired={true}
                                components={animatedComponents}
                                isMulti
                                options={users.data?.data?.payload?.map(user => ({ value: user.user_account_id, label: `${user.first_name} ${user.last_name}` }))}
                                className="rounded-md shadow"
                                isDisabled={users.isLoading}
                                value={approvers}
                                onChange={setApprovers}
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
                            <p className="text-red-500 text-xs font-semibold">{errors.approvers}</p>
                        </div>
                    </div>

                    <div className="flex space-x-5 justify-end">
                        <div className="w-full md:w-4/12 lg:w-3/12">
                            <button type="submit" className="w-full py-2 mt-6 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none" onClick={() => setMessage('')}>Save</button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );

};

export default Minutes;