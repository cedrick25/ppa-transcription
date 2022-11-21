import { useContext, useState, useEffect } from 'react';
import { useParams, Link } from "react-router-dom";
import { AuthContext } from '../../contexts/AuthContext';
import { useQuery, useMutation } from 'react-query';
import ReactPaginate from 'react-paginate';
// import { createSpeechlySpeechRecognition } from '@speechly/speech-recognition-polyfill';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import axios from 'axios';
import dayjs from 'dayjs';
import classnames from 'classnames';
import { useInput } from '../../hooks/input-hook';

import SearchBox from '../partials/SearchBox';
import Statement from '../partials/Statement';
import DocumentDownloadIcon from '../partials/icons/DocumentDownload';

// const appId = process.env.REACT_APP_SPEECHLY_APP_ID;
// const SpeechlySpeechRecognition = createSpeechlySpeechRecognition(appId);
// SpeechRecognition.applyPolyfill(SpeechlySpeechRecognition);

const Room = ({ history }) => {
    const { meeting_id } = useParams();
    const [auth,] = useContext(AuthContext);
    const [host, setHost] = useState();
    const isAdmin = auth.user.user_type === '1';

    const [isAuthorized, setIsAuthorized] = useState(false);
    const [meetingName, setMeetingName] = useState('');
    const [meetingDetails, setMeetingDetails] = useState('');
    const [meetingPassword, setMeetingPassword] = useState('');
    const { value: password, bind: bindPassword } = useInput('');
    const [isClosed, setIsClosed] = useState(false);

    const limit = 10;
    const [offset, setOffset] = useState(0);
    const [query, setQuery] = useState('');
    
    const [recording, setRecording] = useState(false);
    const [lastTranscript, setLastTranscript] = useState('');
    const {
        // listening,
        // transcript,
        // interimTranscript,
        finalTranscript,
        // resetTranscript
        browserSupportsSpeechRecognition,
        // browserSupportsContinuousListening,
        isMicrophoneAvailable,
    } = useSpeechRecognition();

    const toggleListening = () => {
        if (!recording) {
            SpeechRecognition.startListening({ continuous: true });
        } else {
            SpeechRecognition.stopListening();
        }

        // if (recording) {
        //     SpeechRecognition.stopListening();
        // }

        setRecording(!recording);
    }

    // useEffect(() => {
    //     if (recording) {
    //         SpeechRecognition.startListening({ continuous: true });
    //     }
    // }, [recording]);

    const recordStatement = useMutation(data => axios.post(`/Meetings/record`, data));

    useEffect(() => {
        let statement = finalTranscript.substr(lastTranscript.length, finalTranscript.length).trim();
        console.log(finalTranscript);
        console.log(statement);

        setLastTranscript(finalTranscript);

        if (statement.length > 0) recordStatement.mutate({ meeting_id, transcription: statement });

        return () => {
            console.log('stop recording')
            // SpeechRecognition.stopListening();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [finalTranscript]);

    // useEffect(() => {
    //     if (!listening) {
    //         SpeechRecognition.stopListening();
    //     }

    //     console.log(listening)

    //     setRecording(listening);
    // }, [listening]);

    useQuery('meeting', () => axios.get(`/Meetings/get/meeting_id/${meeting_id}`), {
        refetchOnWindowFocus: false,
        enabled: typeof meeting_id !== 'undefined',
        retry: false,
        onSuccess: response => {
            const {
                user_account_id: host,
                meeting_name,
                meeting_password,
                schedule_date,
                schedule_start,
                schedule_end,
                closed_at,
            } = response.data.payload;

            setHost(host);
            setMeetingName(meeting_name);
            setMeetingDetails(`${dayjs(schedule_date).format('MMM DD, YYYY')} ${dayjs(schedule_date + ' ' + schedule_start).format('h:mm A')} - ${dayjs(schedule_date + ' ' + schedule_end).format('h:mm A')}`);
            setMeetingPassword(meeting_password);
            setIsClosed(closed_at ? true : false);
            setIsAuthorized(meeting_password === '');
        },
        onError: () => history.replace('/meetings'),
    });

    const joinMeeting = useMutation(data => axios.get(`/Meetings/join/meeting_id/${data.meeting_id}`));

    useEffect(() => {
        if (!isClosed && isAuthorized) joinMeeting.mutate({ meeting_id });

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isAuthorized, meeting_id]);

    const participants = useQuery('participants', () => axios.get(`/Meetings/participants/meeting_id/${meeting_id}`), {
        retry: false,
        refetchInterval: 5000,
    });

    const getStatements = (offset, query, isClosed) => axios.get(`/Meetings/statements/meeting_id/${meeting_id}/version/${(!isClosed ? 'ORIGINAL' : 'EDITED')}/limit/${limit}/offset/${offset}/like/${query}`);

    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(['statements', offset, query, isClosed], () => getStatements(offset, query, isClosed), {
        retry: false,
        refetchInterval: 5000,
    });

    const start = offset + 1;
    const end = offset + response?.data?.payload?.length;

    const handlePageClick = data => setOffset(Math.ceil(data.selected * limit));

    const handleSearchInput = (e, callback) => {
        callback(e.target.value);
        setOffset(0);
    };

    const authorize = e => {
        e.preventDefault();

        if (password === meetingPassword) {
            setIsAuthorized(true);
        } else {
            history.replace('/meetings');
        }
    };

    return (
        !isAuthorized
            ? <>
                <h1 className="text-gray-700 text-xl font-bold uppercase">{meetingName}</h1>
                <h1 className="text-gray-700 text-xl font-bold">{finalTranscript}</h1>
                <form className="flex items-end space-x-5 mt-3" onSubmit={authorize}>
                    <div className="w-full md:w-1/3 flex flex-col space-y-2 mt-3 text-sm">
                        <label htmlFor="password" className="font-semibold text-gray-500">Enter Meeting Password</label>
                        <input type="password"
                            id="password"
                            name="password"
                            className="text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none"
                            {...bindPassword}
                            placeholder="Enter Meeting Password"
                            autoComplete="off"
                            autoCapitalize="off"
                            required
                        />
                    </div>
                    <div>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none">
                            Join
                        </button>
                    </div>
                </form>
            </>
            :
            <div className={classnames('flex flex-col', {
                // 'flex': !isLocked,
                // 'hidden': isLocked,
            })}>
                <div className="flex justify-between">
                    <div>
                        <h1 className="text-gray-700 text-xl font-bold uppercase">{meetingName}</h1>
                        <p className="text-gray-500 text-sm font-semibold tracking-wide mt-1">{meetingDetails}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                        {
                            isClosed && (isAdmin || auth.user.id === host)
                            && <Link to={`/meetings/${meeting_id}/transcript`} className="pl-2 pr-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none flex items-center">
                                <DocumentDownloadIcon className="h-5 w-5 mr-2" />
                                Download Transcript
                            </Link>
                        }

                        { !browserSupportsSpeechRecognition && <div className="text-red-500 font-semibold">Browser does not support Speech Recognition</div> }

                        { !isMicrophoneAvailable && <div className="text-red-500 font-semibold">Microphone is not available</div> }

                        {
                            (!isClosed && browserSupportsSpeechRecognition && isMicrophoneAvailable)
                            && <button 
                                type="button" 
                                className={classnames('flex pl-2 pr-3 py-2 text-sm font-medium text-white shadow rounded hover:shadow-none', {
                                    'bg-red-500 hover:bg-red-600': recording,
                                    'bg-emerald-500 hover:bg-emerald-600': !recording
                                })} 
                                onClick={toggleListening}
                                // onTouchStart={SpeechRecognition.startListening}
                                // onMouseDown={SpeechRecognition.startListening}
                                // onTouchEnd={SpeechRecognition.stopListening}
                                // onMouseUp={SpeechRecognition.stopListening}
                            >
                                <div className="mr-2">
                                    {
                                        !recording
                                            ? <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                                            </svg>
                                            : <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd" />
                                            </svg>
                                    }
                                </div>
                                {!recording ? 'Start' : 'Stop'} Recording
                            </button>
                        }

                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-start flex-grow mt-12">
                    {/* Participants */}
                    <div className="w-full md:w-4/12 xl:w-3/12 h-full overflow-x-hidden overflow-y-auto bg-white shadow rounded-md mr-5 mb-5 flex flex-col">
                        <div className="bg-cool-gray-50 border-b border-gray-100 text-gray-500 p-3 font-semibold text-sm">Participants</div>
                        <div className="p-3">
                            {
                                participants.isLoading
                                    ? <div className="text-gray-600 text-sm">Loading...</div>
                                    : participants.isError
                                        ? <div className="text-gray-600 text-sm">No results found.</div>
                                        : participants.data.data.payload.length > 0
                                            ? participants.data.data.payload.map((participant, i) => {
                                                const {
                                                    // participant_id,
                                                    first_name,
                                                    last_name,
                                                } = participant;

                                                return (
                                                    <div key={i} className="flex flex-col py-1 text-sm">
                                                        <span className="font-semibold capitalize text-cool-gray-700">{`${first_name} ${last_name}`}</span>
                                                    </div>
                                                );
                                            })
                                            : <div className="bg-white shadow rounded text-gray-600 text-sm p-5">No results found.</div>
                            }
                        </div>
                    </div>

                    {/* Statements */}
                    <div className="w-full md:w-8/12 xl:w-9/12">
                        {/* <p>{transcript}</p>
                    <p className="mt-5">{interimTranscript}</p> */}

                        <div className="mb-4 flex justify-end text-sm">
                            <div className="w-full">
                                <SearchBox
                                    value={query}
                                    onChange={e => handleSearchInput(e, setQuery)}
                                    placeholder="Search Statements"
                                />
                            </div>
                        </div>

                        {
                            isLoading
                                ? <div className="bg-white shadow rounded text-gray-600 text-sm p-5">Loading...</div>
                                : isError
                                    ? <div className="bg-white shadow rounded text-gray-600 text-sm p-5">No results found.</div>
                                    : response.data.payload.length > 0
                                        ? (
                                            <>
                                                <div>
                                                    {
                                                        response.data.payload.map(statement => {
                                                            const {
                                                                statement_id,
                                                                created_at,
                                                                transcription,
                                                                first_name,
                                                                last_name,
                                                            } = statement;

                                                            return (
                                                                <Statement
                                                                    key={statement_id}
                                                                    id={statement_id}
                                                                    editable={isClosed && (isAdmin || auth.user.id === host)}
                                                                    statement={transcription}
                                                                    person={`${first_name} ${last_name}`}
                                                                    timeStamp={dayjs(created_at).format('MMM DD, YYYY h:mm A')}
                                                                    onDelete={refetch}
                                                                />
                                                            );
                                                        })
                                                    }
                                                </div>

                                                <div className="w-full flex justify-end overflow-x-auto md:overflow-visible mt-5">
                                                    <div className="text-xs ml-2 mr-auto font-semibold text-gray-700 flex items-center">{response.data.total > 1 && `${start} - ${end} of ${response.data.total} items`}</div>
                                                    <ReactPaginate
                                                        containerClassName={'flex text-xs font-semibold shadow bg-white rounded-md'}
                                                        pageClassName={'flex items-stretch text-gray-500 hover:text-gray-700'}
                                                        pageLinkClassName={'px-3 py-2 mw-14 cursor-pointer hover:bg-gray-200 select-none'}
                                                        activeClassName={'flex items-stretch'}
                                                        activeLinkClassName={'px-3 py-2 text-white bg-light-blue-500 mw-14 cursor-pointer hover:bg-light-blue-500'}
                                                        previousLabel={
                                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                                            </svg>
                                                        }
                                                        previousClassName={'flex items-stretch text-gray-500'}
                                                        previousLinkClassName={'px-3 py-2 mw-14 cursor-pointer rounded-l hover:bg-gray-200 hover:text-gray-700 select-none'}
                                                        nextLabel={
                                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                                            </svg>
                                                        }
                                                        nextClassName={'flex items-stretch text-gray-500'}
                                                        nextLinkClassName={'px-3 py-2 mw-14 cursor-pointer rounded-r hover:bg-gray-200 hover:text-gray-700 select-none'}
                                                        breakLabel={'...'}
                                                        breakClassName={'text-gray-500 px-3 py-2 mw-14 cursor-pointer'}
                                                        marginPagesDisplayed={2}
                                                        forcePage={offset / limit}
                                                        pageRangeDisplayed={5}
                                                        pageCount={response.data.totalPages}
                                                        onPageChange={handlePageClick}
                                                    />
                                                </div>
                                            </>
                                        )
                                        : <div className="bg-white shadow rounded text-gray-600 text-sm p-5">No results found.</div>
                        }
                    </div>
                </div>
            </div >
    );
};

export default Room;