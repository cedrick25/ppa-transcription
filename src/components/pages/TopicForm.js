import { useState, useContext, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useInput } from '../../hooks/input-hook';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import classnames from 'classnames';
import Alert from '../partials/Alert';
import { smoothScrollToTop } from '../layouts/ScrollToTop';
import { AuthContext } from '../../contexts/AuthContext';
// import { useEditor } from '@tiptap/react'
// import TipTapEditor, { editorConfig } from '../partials/tiptap/TipTapEditor';

const TopicForm = ({ history }) => {
    const [auth,] = useContext(AuthContext);
    const [host, setHost] = useState();
    const { meeting_id, topic_id } = useParams();
    const meeting = useQuery('meeting', () => axios.get(`/Meetings/get/meeting_id/${meeting_id}`), {
        onSuccess: response => {
            const {
                user_account_id: host,
                closed_at: isClosed,
            } = response.data.payload;

            if (!isClosed) history.replace('/meetings');

            setHost(host);
        }
    });
    
    const title = (meeting.isError || meeting.isError) ? 'Meeting' : meeting?.data?.data?.payload.meeting_name;
    const operation = !topic_id ? 'Create' : 'Update';
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: subjectMatter, bind: bindSubjectMatter, setValue: setSubjectMatter, reset: resetSubjectMatter } = useInput('');
    const { value: summary, bind: bindSummary, setValue: setSummary, reset: resetSummary } = useInput('');
    const { value: resolution, bind: bindResolution, setValue: setResolution, reset: resetResolution } = useInput('');
    // const summaryEditor = useEditor(editorConfig);
    // const resolutionEditor = useEditor(editorConfig);

    useQuery('topic', () => axios.get(`/Topics/get/topic_id/${topic_id}`), {
        enabled: typeof topic_id !== 'undefined',
        retry: false,
        onSuccess: response => {
            const { subject_matter: subjectMatter, summary, resolution } = response.data.payload;

            setSubjectMatter(subjectMatter);
            setSummary(summary);
            setResolution(resolution);
            // summaryEditor.commands.setContent(summary);
            // resolutionEditor.commands.setContent(resolution);
        },
        onError: () => history.replace(`/meetings/${meeting_id}/minutes`),
    });

    const onFormSubmit = e => {
        e.preventDefault();

        const fields = {
            meeting_id,
            subject_matter: subjectMatter,
            summary,
            resolution,
            // summary: summaryEditor.getHTML(),
            // resolution: resolutionEditor.getHTML(),
        };

        // Send request to API
        validateForm(() => !topic_id
            ? insertTopic.mutate({
                ...fields
            })
            : updateTopic.mutate({
                topic_id,
                ...fields
            })
        );
    };

    useEffect(() => {
        if (typeof host !== 'undefined' && (auth.user.user_type !== '1' && auth.user.id !== host)) history.replace('/meetings');

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [host]);

    const insertTopic = useMutation(userData => axios.post('/Topics/create', userData), {
        onSuccess: () => {
            setStatus('Success');
            setMessage('Topic Created!');
            resetSubjectMatter();
            resetSummary();
            resetResolution();
            // summaryEditor.commands.setContent('');
            // resolutionEditor.commands.setContent('');
            smoothScrollToTop();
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

    const updateTopic = useMutation(userData => axios.post('/Topics/update', userData), {
        onSuccess: () => {
            setStatus('Success');
            setMessage('Topic Updated!');
            smoothScrollToTop();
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

        if (!subjectMatter) validationErrors.subjectMatter = 'Subject Matter is required';
        if (!summary) validationErrors.summary = 'Summary of Discussion is required';
        if (!resolution) validationErrors.resolution = 'Agreement / Resolution is required';
        // if (!summaryEditor.getHTML()) validationErrors.summary = 'Summary of Discussion is required';
        // if (!resolutionEditor.getHTML()) validationErrors.resolution = 'Agreement / Resolution is required';

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    return (
        <div>
            <div className="flex-grow-0 flex justify-between items-start">
                <div>
                    <Link to={`/meetings/${meeting_id}`} title="Visit Meeting" className="text-gray-700 text-xl font-bold uppercase hover:text-light-blue-600">{title}</Link>
                    <p className="text-gray-500 text-sm font-semibold tracking-wide mt-1">
                        <Link to={`/meetings/${meeting_id}/minutes`} title="Edit Minutes of the Meeting" className="mr-2 font-semibold text-light-blue-400 hover:text-light-blue-600 focus:outline-none">Minutes of the Meeting</Link>
                        &gt; {operation} Topic
                    </p>
                </div>
            </div>

            <form action="" onSubmit={onFormSubmit} className="mt-10">
                <div className="w-full md:w-9/12 lg:w-7/12 flex flex-col text-sm">
                    {message && <Alert type={status.toLocaleLowerCase()} title={status} showIcon={false}>{message}</Alert>}
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="subjectMatter" className="font-semibold text-gray-500">Subject Matter</label>
                        <input type="text"
                            name="subjectMatter"
                            className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                'border-red-400 outline-none shadow-none': errors.subjectMatter
                            })}
                            {...bindSubjectMatter}
                            placeholder="National Uniform Committee"
                            autoComplete="off"
                            autoCapitalize="off"
                            required
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.subjectMatter}</p>
                    </div>

                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="summary" className="font-semibold text-gray-500">Summary of Discussion</label>
                        <textarea
                            name="summary"
                            className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                'border-red-400 outline-none shadow-none': errors.summary
                            })}
                            {...bindSummary}
                            placeholder="Summary of Discussion"
                            rows="10"
                            autoComplete="off"
                            autoCapitalize="off"
                            required
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.summary}</p>
                    </div>

                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="resolution" className="font-semibold text-gray-500">Agreement / Resolution</label>
                        <textarea
                            name="resolution"
                            className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                'border-red-400 outline-none shadow-none': errors.resolution
                            })}
                            {...bindResolution}
                            placeholder="Agreement / Resolution"
                            rows="10"
                            autoComplete="off"
                            autoCapitalize="off"
                            required
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.resolution}</p>
                    </div>

                    {/* <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="summaryEditor" className="font-semibold text-gray-500">Summary of Discussion</label>
                        <TipTapEditor editor={summaryEditor} />
                        <p className="text-red-500 text-xs font-semibold">{errors.summary}</p>
                    </div>

                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="resolutionEditor" className="font-semibold text-gray-500">Agreement / Resolution</label>
                        <TipTapEditor editor={resolutionEditor} />
                        <p className="text-red-500 text-xs font-semibold">{errors.resolution}</p>
                    </div> */}

                    <div className="md:flex md:space-x-5 justify-end">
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

export default TopicForm;