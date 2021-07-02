import { useState, useContext } from 'react';
import { useQuery, useMutation } from 'react-query';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import ReactPaginate from 'react-paginate';
import axios from 'axios';
import dayjs from 'dayjs';
import Dropdown from '../partials/Dropdown';
import SearchBox from '../partials/SearchBox';
import Alert from '../partials/Alert';
import Modal from '../partials/Modal';
import TableLoader from '../partials/placeholders/TableLoader';

const Meetings = ({ history }) => {
    const limit = 10;
    const [offset, setOffset] = useState(0);
    const [query, setQuery] = useState('');

    const [auth,] = useContext(AuthContext);
    const isAdmin = auth.user.user_type === '1';

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [meetingId, setMeetingId] = useState('');
    const [meetingName, setMeetingName] = useState('');
    const [currentScheduleDate, setCurrentScheduleDate] = useState('');
    const [scheduleDate, setScheduleDate] = useState('');
    const [scheduleStart, setScheduleStart] = useState('');
    const [scheduleEnd, setScheduleEnd] = useState('');
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState([]);

    const resetAlerts = () => {
        setErrors([]);
        setMessage('');
    };

    const showModal = (
        meetingId = '',
        meetingName = '',
        scheduleDate = '',
        scheduleStart = '',
        scheduleEnd = '',
    ) => {
        setMessage('');
        setErrors('');
        setMeetingId(meetingId);
        setMeetingName(meetingName);
        setCurrentScheduleDate(scheduleDate);
        setScheduleDate(scheduleDate);
        setScheduleStart(scheduleStart);
        setScheduleEnd(scheduleEnd);

        setIsModalVisible(true);
    };

    const getMeetings = (offset, query) => axios.get(`/Meetings/get/limit/${limit}/offset/${offset}/like/${query}`);

    const {
        isLoading,
        isError,
        data: response,
        // error, 
        refetch,
    } = useQuery(['meetings', offset, query], () => getMeetings(offset, query), {
        retry: false,
        keepPreviousData: true,
        staleTime: 'Infinity'
    });

    const handlePageClick = data => setOffset(Math.ceil(data.selected * limit));

    const handleSearchInput = (e, callback) => {
        // // Do not accept spaces
        // if (e.currentTarget.value.includes(' '))
        //     e.currentTarget.value = e.currentTarget.value.replace(/\s/g, '');

        callback(e.target.value);
        setOffset(0);
    };

    const joinMeeting = useMutation(data => axios.get(`/Meetings/join/meeting_id/${data.meeting_id}`), {
        onMutate: data => history.replace(`/meetings/${data.meeting_id}`)
    });

    const validateForm = e => {
        e.preventDefault();

        let validationErrors = [];

        if (!meetingName) validationErrors.push('Meeting Name is required');
        if (!scheduleDate) validationErrors.push('Schedule Date is required');
        if (!scheduleStart) validationErrors.push('Start Time is required');
        if (!scheduleEnd) validationErrors.push('End Time is required');

        setErrors(validationErrors);

        if (validationErrors.length < 1) {
            upsertMeeting.mutate({
                meeting_id: meetingId,
                meeting_name: meetingName,
                schedule_date: scheduleDate,
                schedule_start: scheduleStart,
                schedule_end: scheduleEnd,
            });
        }
    };

    const upsertMeeting = useMutation(data => axios.post(`/Meetings/${data.meeting_id === '' ? 'create' : 'update'}`, data), {
        onSuccess: response => {
            const operation = response.data.message === 'SUCCESS INSERTING DATA!' ? 'Added' : 'Updated';
            setMessage(`Meeting ${operation}!`);

            if (operation === 'Added') {
                setMeetingId('');
                setMeetingName('');
                setScheduleDate('');
                setScheduleStart('');
                setScheduleEnd('');
            }

            refetch();
        },
        onError: error => {
            const { errors, message } = error.response.data;

            console.log(message)

            setErrors(errors
                ? Object.values(errors)
                : [message]
            );
        },
    });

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

                <button type="button" className="pl-2 pr-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none flex items-center" onClick={() => showModal()}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    New Meeting
                </button>
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Name', 'Date', 'Schedule', 'Host', 'Actions']} rowCount={limit} />
                    : isError
                        ? <div className="bg-white shadow rounded text-gray-600 text-sm p-5">No results found.</div>
                        : response.data.payload.length > 0
                            ? (
                                <>
                                    <div className="w-full overflow-y-hidden overflow-x-auto mb-5 pb-5">
                                        <table className="text-gray-600 w-full text-left bg-white shadow rounded-md text-sm">
                                            <thead className="bg-cool-gray-50 border-b border-gray-100 text-gray-500 uppercase">
                                                <tr>
                                                    <th className="px-6 py-3 font-semibold w-72">Name</th>
                                                    <th className="px-6 py-3 font-semibold">Date</th>
                                                    <th className="px-6 py-3 font-semibold">Schedule</th>
                                                    <th className="px-6 py-3 font-semibold w-72">Host</th>
                                                    <th className="px-6 py-3 font-semibold">Actions</th>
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
                                                        } = meeting;

                                                        return (
                                                            <tr key={meeting_id} className="">
                                                                <td className="px-6 py-3">{meeting_name}</td>
                                                                <td className="px-6 py-3 whitespace-nowrap">{`${dayjs(schedule_date).format('MMM DD, YYYY')}`}</td>
                                                                <td className="px-6 py-3 whitespace-nowrap">{`${dayjs(schedule_date + ' ' + schedule_start).format('h:mm A')} - ${dayjs(schedule_date + ' ' + schedule_end).format('h:mm A')}`}</td>
                                                                <td className="px-6 py-3">{`${first_name} ${last_name}`}</td>
                                                                <td className="px-6 py-3">
                                                                    <div className="flex justify-between items-middle">
                                                                        <button type="button" className="px-4 py-1 font-medium text-white bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600" onClick={() => joinMeeting.mutate({ meeting_id })}>Join</button>
                                                                    
                                                                        {
                                                                            // Show Dropdown if User is Meeting Host or has Admin Role
                                                                            (auth.user.id === user_account_id.toString() || isAdmin)
                                                                            && <Dropdown
                                                                                title={<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                                                                    <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                                                                                </svg>}
                                                                                dropdownClassName="-mt-7 right-7"
                                                                            >
                                                                                <div className="py-1">
                                                                                    <button className="text-gray-700 flex justify-between w-full px-4 py-1 text-sm leading-5 cursor-pointer hover:bg-cool-gray-50 focus:outline-none" onClick={() => showModal(meeting_id, meeting_name, schedule_date, schedule_start, schedule_end)}>Edit</button>
                                                                                    {
                                                                                        isAdmin
                                                                                        && <Link to={`/meetings/${meeting_id}/transcript`} className="text-gray-700 flex justify-between w-full px-4 py-1 text-sm leading-5 cursor-pointer hover:bg-cool-gray-50 focus:outline-none" >Transcript</Link>
                                                                                    }
                                                                                    
                                                                                </div>
                                                                            </Dropdown>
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

            {/* Create / Update Meeting Modal */}
            <Modal visible={isModalVisible} onClose={() => setIsModalVisible(false)} title={`${meetingId === '' ? 'Create' : 'Edit'} Meeting`}>
                <div className="flex flex-col w-full pt-3">
                    {(errors.length > 0) && <Alert type="error" title="Error" showIcon={false}>{errors.map(err => <p className="mb-1" key={err}>{err}</p>)}</Alert>}

                    {message && <Alert type="success" title="Success" showIcon={false}>{message}</Alert>}

                    <form action="" onSubmit={validateForm}>
                        <div className="my-3">
                            <label htmlFor="meeting_name" className="font-semibold text-gray-600 text-sm">Name</label>
                            <input type="text" className="text-sm text-black bg-gray-100 relative w-full border-0 placeholder-gray-400 rounded px-3 py-2 mt-2 ease-linear transition-all duration-150 shadow focus:outline-none focus:ring" name="meeting_name" id="meeting_name" value={meetingName} onChange={e => setMeetingName(e.target.value)} autoComplete="off" required />
                        </div>

                        <label htmlFor="schedule_date" className="font-semibold text-gray-600 text-sm mt-2">Schedule</label>
                        <div className="flex flex-col md:flex-row space-x-2">
                            <div className="w-full md:w-1/3 px-0 md:pr-1 mb-3">
                                <input type="date" className="text-sm text-black bg-gray-100 relative w-full border-0 placeholder-gray-400 rounded px-3 py-2 mt-2 ease-linear transition-all duration-150 shadow focus:outline-none focus:ring" name="schedule_date" id="schedule_date" value={scheduleDate} min={meetingId === '' ? dayjs().format('YYYY-MM-DD') : currentScheduleDate} onChange={e => setScheduleDate(e.target.value)} required />
                                <label htmlFor="schedule_date" className="font-semibold text-gray-500 text-xs mt-1 ml-1" >Date</label>
                            </div>
                            <div className="w-full md:w-1/3 px-0 md:pr-1 mb-3">
                                <input type="time" className="text-sm text-black bg-gray-100 relative w-full border-0 placeholder-gray-400 rounded px-3 py-2 mt-2 ease-linear transition-all duration-150 shadow focus:outline-none focus:ring" name="schedule_start" id="schedule_start" value={scheduleStart} onChange={e => setScheduleStart(e.target.value)} required />
                                <label htmlFor="schedule_start" className="font-semibold text-gray-500 text-xs mt-1 ml-1">Start</label>
                            </div>
                            <div className="w-full md:w-1/3 px-0 md:pl-1 mb-3">
                                <input type="time" className="text-sm text-black bg-gray-100 relative w-full border-0 placeholder-gray-400 rounded px-3 py-2 mt-2 ease-linear transition-all duration-150 shadow focus:outline-none focus:ring disabled:bg-gray-200" name="schedule_end" id="schedule_end" value={scheduleEnd} min={scheduleStart} onChange={e => setScheduleEnd(e.target.value)} required disabled={!scheduleStart} />
                                <label htmlFor="schedule_end" className="font-semibold text-gray-500 text-xs mt-1 ml-1">End</label>
                            </div>
                        </div>
                        <div className="mt-5 flex">
                            <button type="submit" className="ml-auto px-4 py-2 font-medium text-white bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 text-sm" onClick={resetAlerts}>{meetingId === '' ? 'Create' : 'Update'}</button>
                        </div>
                    </form>
                </div>
            </Modal>
        </div >
    );
};

export default Meetings;