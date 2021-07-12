import { useState, useContext, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useInput } from '../../hooks/input-hook';
import selectStyles from '../../utils/selectStyles';
import { AuthContext } from '../../contexts/AuthContext';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import classnames from 'classnames';
import Select from 'react-select';
import makeAnimated from 'react-select/animated';
// import { useEditor } from '@tiptap/react'
// import TipTapEditor, { editorConfig } from '../partials/tiptap/TipTapEditor';
import DocumentDownloadIcon from '../partials/icons/DocumentDownload';
import Topics from '../layouts/Topics';
import Alert from '../partials/Alert';
import { smoothScrollToTop } from '../layouts/ScrollToTop';

const Minutes = ({ history }) => {
    const { meeting_id } = useParams();
    const meeting = useQuery('meeting', () => axios.get(`/Meetings/get/meeting_id/${meeting_id}`));
    const title = (meeting.isError || meeting.isError) ? 'Meeting' : meeting?.data?.data?.payload.meeting_name;
    const [auth,] = useContext(AuthContext);
    const [host, setHost] = useState();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: meetingVenue, bind: bindMeetingVenue, setValue: setMeetingVenue } = useInput('');
    const { value: preliminaries, bind: bindPreliminaries, setValue: setPreliminaries } = useInput('');
    const { value: reading, bind: bindReading, setValue: setReading } = useInput('');
    const { value: remarks, bind: bindRemarks, setValue: setRemarks } = useInput('');
    const { value: authors, setValue: setAuthors } = useInput([]);
    const { value: reviewers, setValue: setReviewers } = useInput([]);
    const { value: approvers, setValue: setApprovers } = useInput([]);

    const animatedComponents = makeAnimated();

    // const preliminariesEditor = useEditor(editorConfig);
    // const readingEditor = useEditor(editorConfig);
    // const remarksEditor = useEditor(editorConfig);

    const users = useQuery('users', () => axios.get('/User_accounts/get'));

    useQuery('meeting_details', () => axios.get(`/Meetings/get/meeting_id/${meeting_id}`), {
        enabled: typeof meeting_id !== 'undefined',
        retry: false,
        keepPreviousData: true,
        staleTime: 'Infinity',
        refetchOnWindowFocus: false,
        onSuccess: response => {
            const {
                user_account_id: host,
                closed_at: isClosed,
                minutes: {
                    meeting_venue: meetingVenue,
                    preliminaries,
                    reading,
                    remarks,
                    authors,
                    reviewers,
                    approvers,
                },
            } = response.data.payload;

            if (!isClosed) history.replace('/meetings');

            setHost(host);
            setMeetingVenue(meetingVenue || '');
            setPreliminaries(preliminaries || '');
            setReading(reading || '');
            setRemarks(remarks || '');
            // preliminariesEditor.commands.setContent(preliminaries);
            // readingEditor.commands.setContent(reading);
            // remarksEditor.commands.setContent(remarks);

            const options = users.data?.data?.payload?.map(obj => ({ value: obj.user_account_id, label: `${obj.first_name} ${obj.last_name}` }));
            setAuthors(options?.filter((el) => authors && authors?.some((f) => f.value === el.value)));
            setReviewers(options?.filter((el) => reviewers && reviewers?.some((f) => f.value === el.value)));
            setApprovers(options?.filter((el) => approvers && approvers?.some((f) => f.value === el.value)));
        },
        onError: () => history.replace('/meetings'),
    });

    const validateForm = callback => {
        const validationErrors = {};

        // if (!meetingVenue) validationErrors.meetingVenue = 'Meeting Venue is required';

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const upsertMinutes = useMutation(data => axios.post('/Minutes/upsert', data), {
        onSuccess: () => {
            setStatus('Success');
            setMessage('Minutes Updated!');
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
        smoothScrollToTop();

        const fields = {
            meeting_venue: meetingVenue,
            preliminaries,
            reading,
            remarks,
            // preliminaries: preliminariesEditor.getHTML(),
            // reading: readingEditor.getHTML(),
            // remarks: remarksEditor.getHTML(),
            authors,
            reviewers,
            approvers,
        };

        // console.log(fields);

        // Send request to API
        validateForm(() =>
            upsertMinutes.mutate({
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
            <div className="flex-grow-0 flex justify-between items-start w-full md:w-9/12 lg:w-7/12">
                <div>
                    <Link to={`/meetings/${meeting_id}`} title="Visit Meeting" className="text-gray-700 text-xl font-bold uppercase hover:text-light-blue-600">{title}</Link>
                    <p className="text-gray-500 text-sm font-semibold tracking-wide mt-1">Minutes of the Meeting</p>
                </div>

                <Link to={`/meetings/${meeting_id}/minutes/download`} className="pl-2 pr-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none flex items-center">
                    <DocumentDownloadIcon className="h-5 w-5 mr-2" />
                    Download Minutes
                </Link>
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
                                autoComplete="off"
                                autoCapitalize="off"
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.meetingVenue}</p>
                        </div>
                    </div>

                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="preliminaries" className="font-semibold text-gray-500">Preliminaries</label>
                        <textarea
                            name="preliminaries"
                            className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                'border-red-400 outline-none shadow-none': errors.preliminaries
                            })}
                            {...bindPreliminaries}
                            placeholder="Preliminaries"
                            rows="10"
                            autoComplete="off"
                            autoCapitalize="off"
                            required
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.preliminaries}</p>
                    </div>

                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="reading" className="font-semibold text-gray-500">Reading of the Minutes</label>
                        <textarea
                            name="reading"
                            className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                'border-red-400 outline-none shadow-none': errors.reading
                            })}
                            {...bindReading}
                            placeholder="Reading of the Minutes"
                            rows="10"
                            autoComplete="off"
                            autoCapitalize="off"
                            required
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.reading}</p>
                    </div>

                    {/* <div className="flex space-x-5">
                        <div className="w-full flex flex-col space-y-2 mt-3">
                            <label htmlFor="preliminariesEditor" className="font-semibold text-gray-500">Preliminaries</label>
                            <TipTapEditor editor={preliminariesEditor} />
                            <p className="text-red-500 text-xs font-semibold">{errors.preliminaries}</p>
                        </div>
                    </div>

                    <div className="flex space-x-5">
                        <div className="w-full flex flex-col space-y-2 mt-3">
                            <label htmlFor="readingEditor" className="font-semibold text-gray-500">Reading of the Minutes</label>
                            <TipTapEditor editor={readingEditor} />
                            <p className="text-red-500 text-xs font-semibold">{errors.reading}</p>
                        </div>
                    </div> */}

                    <Topics />

                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="remarks" className="font-semibold text-gray-500">Remarks</label>
                        <textarea
                            name="remarks"
                            className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                'border-red-400 outline-none shadow-none': errors.remarks
                            })}
                            {...bindRemarks}
                            placeholder="Remarks"
                            rows="10"
                            autoComplete="off"
                            autoCapitalize="off"
                            required
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.remarks}</p>
                    </div>

                    {/* <div className="flex space-x-5">
                        <div className="w-full flex flex-col space-y-2 mt-3">
                            <label htmlFor="remarksEditor" className="font-semibold text-gray-500">Remarks</label>
                            <TipTapEditor editor={remarksEditor} />
                            <p className="text-red-500 text-xs font-semibold">{errors.remarks}</p>
                        </div>
                    </div> */}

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
                                styles={selectStyles}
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
                                styles={selectStyles}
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
                                styles={selectStyles}
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.approvers}</p>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button type="submit" className="px-5 py-2 mt-6 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none" onClick={() => setMessage('')}>Save Changes</button>
                    </div>
                </div>
            </form>
        </div>
    );

};

export default Minutes;