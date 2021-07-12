import { useState, useContext } from 'react';
import { useQuery, useMutation } from 'react-query';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import ReactPaginate from 'react-paginate';
import axios from 'axios';
import dayjs from 'dayjs';
import classnames from 'classnames';
import SearchBox from '../partials/SearchBox';
import TableLoader from '../partials/placeholders/TableLoader';
import PlusIcon from '../partials/icons/Plus';
import PencilAltIcon from '../partials/icons/PencilAlt';
import CloseIcon from '../partials/icons/Close';
import TrashIcon from '../partials/icons/Trash';
import DocumentTextIcon from '../partials/icons/DocumentText';
import Modal from '../partials/Modal';
import { alertIcon } from '../partials/Alert';

const Meetings = () => {
    const limit = 10;
    const [offset, setOffset] = useState(0);
    const [query, setQuery] = useState('');
    const [counters, setCounters] = useState({
        'open': 0,
        'closed': 0,
    });
    const [showClosed, setShowClosed] = useState(false);
    // const [showClosed, setShowClosed] = useState(true);

    const [auth,] = useContext(AuthContext);
    const isAdmin = auth.user.user_type === '1';

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [modalState, setModalState] = useState('CONFIRM_DELETION');
    const [meetingId, setMeetingId] = useState('');
    const [errors, setErrors] = useState('');

    const getMeetings = (showClosed, offset, query) => axios.get(`/Meetings/get/status/${(!showClosed ? 'open' : 'closed')}/limit/${limit}/offset/${offset}/like/${query}`);

    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(['meetings', showClosed, offset, query], () => getMeetings(showClosed, offset, query), {
        retry: false,
        keepPreviousData: true,
        staleTime: 'Infinity',
        onSettled: response => {
            const { counters } = response?.data;

            setCounters(counters);
        }
    });

    const start = offset + 1;
    const end = offset + response?.data?.payload?.length;

    const handlePageClick = data => setOffset(Math.ceil(data.selected * limit));

    const handleSearchInput = (e, callback) => {
        callback(e.target.value);
        setOffset(0);
    };

    const deleteMeeting = useMutation(data => axios.post(`/Meetings/delete`, data), {
        onSuccess: () => {
            setModalState('SUCCESS_DELETION');
            refetch();
        },
        onError: error => {
            const { errors, message } = error.response.data;

            setModalState('ERROR');
            setErrors(errors
                ? Object.values(errors)
                : [message]
            );
        },
    });

    const closeMeeting = useMutation(data => axios.post(`/Meetings/close`, data), {
        onSuccess: () => {
            setModalState('SUCCESS_CLOSING');
            refetch();
        },
        onError: error => {
            const { errors, message } = error.response.data;

            setModalState('ERROR');
            setErrors(errors
                ? Object.values(errors)
                : [message]
            );
        },
    });

    const states = {
        'CONFIRM_DELETION': <>
            <div className="mx-auto mb-5 transform scale-150">
                {alertIcon('warning')}
            </div>
            <div className="text-center">
                <div className="text-3xl font-semibold">Are you sure?</div>
                <div className="mt-3">Are you sure you want to delete this Meeting?</div>
            </div>
            <div className="flex justify-center space-x-5 mt-8">
                <button onClick={() => deleteMeeting.mutate({ meeting_id: meetingId })} className="px-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none">Delete</button>
                <button onClick={() => setIsModalVisible(false)} className="px-4 py-2 text-sm font-medium text-white shadow bg-gray-500 focus:outline-none focus:ring rounded hover:bg-gray-600 hover:shadow-none">Cancel</button>
            </div>
        </>,
        'ERROR': <>
            <div className="mx-auto mb-5 transform scale-150">
                {alertIcon('error')}
            </div>
            <div className="text-center">
                <div className="text-3xl font-semibold">Error</div>
                <div className="mt-3">
                    {
                        errors instanceof Array
                            ? errors.map(m => <p>{m}</p>)
                            : errors
                    }
                </div>
            </div>
            <button onClick={() => setIsModalVisible(false)} className="mx-auto mt-8 px-7 py-2 text-sm font-medium text-white shadow bg-gray-500 focus:outline-none focus:ring rounded hover:bg-gray-600 hover:shadow-none">Cancel</button>
        </>,
        'SUCCESS_DELETION': <>
            <div className="mx-auto mb-5 transform scale-150">
                {alertIcon('success')}
            </div>
            <div className="text-center">
                <div className="text-3xl font-semibold">Success!</div>
                <div className="mt-3">Meeting Deleted.</div>
            </div>
            <button onClick={() => setIsModalVisible(false)} className="mx-auto mt-8 px-7 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none">OK</button>
        </>,
        'CONFIRM_CLOSING': <>
            <div className="mx-auto mb-5 transform scale-150">
                {alertIcon('warning')}
            </div>
            <div className="text-center">
                <div className="text-3xl font-semibold">Are you sure?</div>
                <div className="mt-3">Are you sure you want to close this Meeting?</div>
            </div>
            <div className="flex justify-center space-x-5 mt-8">
                <button onClick={() => closeMeeting.mutate({ meeting_id: meetingId })} className="px-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none">Close</button>
                <button onClick={() => setIsModalVisible(false)} className="px-4 py-2 text-sm font-medium text-white shadow bg-gray-500 focus:outline-none focus:ring rounded hover:bg-gray-600 hover:shadow-none">Cancel</button>
            </div>
        </>,
        'SUCCESS_CLOSING': <>
            <div className="mx-auto mb-5 transform scale-150">
                {alertIcon('success')}
            </div>
            <div className="text-center">
                <div className="text-3xl font-semibold">Success!</div>
                <div className="mt-3">Meeting Closed.</div>
            </div>
            <button onClick={() => setIsModalVisible(false)} className="mx-auto mt-8 px-7 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none">OK</button>
        </>,
    };

    const showConfirmation = (meetingId, operation = 'DELETION') => {
        setMeetingId(meetingId);
        setModalState('CONFIRM_' + operation);
        setIsModalVisible(true);
    };

    return (
        <div>
            <h1 className="text-gray-700 text-xl font-bold uppercase mb-5">Meetings</h1>
            <div className="flex justify-between py-5">
                <div className="w-full md:w-4/12 xl:w-3/12 text-sm">
                    <SearchBox
                        value={query}
                        onChange={e => handleSearchInput(e, setQuery)}
                        placeholder="Search Meetings"
                    />
                </div>

                <Link to="/meetings/create" className="pl-2 pr-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none flex items-center">
                    <PlusIcon className="h-5 w-5 mr-2" />
                    New Meeting
                </Link>
            </div>

            <div className="flex">
                <div className="bg-white flex shadow rounded mb-1">
                    <button onClick={() => { setOffset(0); setShowClosed(false); }} className={classnames('text-gray-500 text-xs font-semibold px-4 py-3 flex space-x-1 border-b-2 border-white transition-all duration-100 ease-in', { 'text-light-blue-400 border-light-blue-400': !showClosed })}>
                        <div>Open</div>
                        <div className={classnames('bg-gray-400 text-white font-semibold rounded-full px-2', { 'bg-light-blue-400': !showClosed })}>{(counters && counters.open) || 0}</div>
                    </button>
                    <button onClick={() => { setOffset(0); setShowClosed(true); }} className={classnames('text-gray-500 text-xs font-semibold px-4 py-3 flex space-x-1 border-b-2 border-white transition-all duration-100 ease-in', { 'text-light-blue-400 border-light-blue-400': showClosed })}>
                        <div>Closed</div>
                        <div className={classnames('bg-gray-400 text-white font-semibold rounded-full px-2', { 'bg-light-blue-400': showClosed })}>{(counters && counters.closed) || 0}</div>
                    </button>
                </div>
            </div>
            {
                isLoading
                    ? <TableLoader headers={['Name', 'Date', 'Schedule', 'Host', '']} rowCount={limit} />
                    : isError
                        ? <div className="bg-white shadow rounded text-gray-600 text-sm p-5">No results found.</div>
                        : response?.data?.payload?.length > 0
                            ? (
                                <>
                                    <div className="w-full overflow-y-hidden overflow-x-auto mb-5 pb-5">
                                        <table className="text-gray-600 w-full text-left bg-white shadow rounded-md text-sm mb-2">
                                            <thead className="bg-cool-gray-50 border-b border-gray-100 text-gray-500 uppercase">
                                                <tr>
                                                    <th className="px-6 py-3 font-semibold w-72">Name</th>
                                                    <th className="px-6 py-3 font-semibold">Date</th>
                                                    <th className="px-6 py-3 font-semibold">Schedule</th>
                                                    <th className="px-6 py-3 font-semibold w-72">Host</th>
                                                    { showClosed && <th className="px-6 py-3 font-semibold w-72">Closed</th> }
                                                    <th className="px-6 py-3 font-semibold"></th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    response.data.payload.map(meeting => {
                                                        const {
                                                            meeting_id,
                                                            meeting_name,
                                                            schedule_date,
                                                            schedule_start,
                                                            schedule_end,
                                                            user_account_id,
                                                            first_name,
                                                            last_name,
                                                            closed_at,
                                                        } = meeting;

                                                        return (
                                                            <tr key={meeting_id} className="">
                                                                <td className="px-6 py-3">
                                                                    <Link to={`/meetings/${meeting_id}`} className="font-semibold text-light-blue-400 hover:text-light-blue-500 cursor-pointer">{meeting_name}</Link>
                                                                </td>
                                                                <td className="px-6 py-3 whitespace-nowrap">{`${dayjs(schedule_date).format('MMM DD, YYYY')}`}</td>
                                                                <td className="px-6 py-3 whitespace-nowrap">{`${dayjs(schedule_date + ' ' + schedule_start).format('h:mm A')} - ${dayjs(schedule_date + ' ' + schedule_end).format('h:mm A')}`}</td>
                                                                <td className="px-6 py-3">{`${first_name} ${last_name}`}</td>
                                                                { showClosed && <td className="px-6 py-3 whitespace-nowrap">{`${dayjs(closed_at).format('MMM DD, YYYY - h:mm A')}`}</td> }
                                                                <td className="px-6 py-3">
                                                                    <div className="flex space-x-3 justify-end items-middle">
                                                                        {/* <Link to={`/meetings/${meeting_id}`} className="p-1 flex items-center uppercase font-semibold bg-white text-light-blue-400 hover:text-light-blue-600 focus:outline-none">
                                                                            <LoginIcon className="h-4 w-4 mr-1" />
                                                                            <small>Join</small>
                                                                        </Link> */}
                                                                        {
                                                                            // Show Dropdown if User is Meeting Host or has Admin Role
                                                                            (auth.user.id === user_account_id.toString() || isAdmin)
                                                                            && <>
                                                                                <Link to={`/meetings/update/${meeting_id}`} className="p-1 flex items-center uppercase font-semibold bg-white text-light-blue-400 hover:text-light-blue-600 focus:outline-none">
                                                                                    <PencilAltIcon className="h-4 w-4 mr-1" />
                                                                                    <small>Edit</small>
                                                                                </Link>
                                                                                {
                                                                                    closed_at === null
                                                                                        ? <button
                                                                                            onClick={() => showConfirmation(meeting_id, 'CLOSING')}
                                                                                            className="p-1 flex items-center uppercase font-semibold bg-white text-light-blue-400 hover:text-light-blue-600 focus:outline-none"
                                                                                        >
                                                                                            <CloseIcon className="h-4 w-4 mr-1" />
                                                                                            <small>Close</small>
                                                                                        </button>
                                                                                        : <Link to={`/meetings/${meeting_id}/minutes`} className="p-1 flex items-center uppercase font-semibold bg-white text-light-blue-400 hover:text-light-blue-600 focus:outline-none">
                                                                                            <DocumentTextIcon className="h-4 w-4 mr-1" />
                                                                                            <small>Minutes</small>
                                                                                        </Link>
                                                                                }

                                                                                <button
                                                                                    onClick={() => showConfirmation(meeting_id, 'DELETION')}
                                                                                    className="p-1 flex items-center uppercase font-semibold bg-white text-red-400 hover:text-red-600 focus:outline-none"
                                                                                >
                                                                                    <TrashIcon className="h-4 w-4 mr-1" />
                                                                                    <small>Delete</small>
                                                                                </button>
                                                                            </>
                                                                        }

                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        );
                                                    })
                                                }
                                            </tbody>
                                        </table>
                                    </div>

                                    <div className="w-full flex justify-end overflow-x-auto md:overflow-visible">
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

            <Modal visible={isModalVisible} onClose={() => setIsModalVisible(false)} title="">
                <div className="flex flex-col w-full pt-3">
                    {states[modalState]}
                </div>
            </Modal>
        </div >
    );
};

export default Meetings;