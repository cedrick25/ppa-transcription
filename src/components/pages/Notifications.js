import { useState } from 'react';
import { useQuery, useMutation } from 'react-query';
import { Link } from 'react-router-dom';
import ReactPaginate from 'react-paginate';
import classnames from 'classnames';
import axios from 'axios';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import SearchBox from '../partials/SearchBox';
import TableLoader from '../partials/placeholders/TableLoader';
import Modal from '../partials/Modal';

dayjs.extend(relativeTime);

const Notifications = () => {
    const limit = 10;
    const [offset, setOffset] = useState(0);
    const [query, setQuery] = useState('');

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [meetingId, setMeetingId] = useState('');
    const [notificationTitle, setNotificationTitle] = useState('');
    const [notificationDescription, setNotificationDescription] = useState('');
    const getNotifications = (offset, query) => axios.get(`/Notifications/get/limit/${limit}/offset/${offset}/like/${query}`);

    const {
        isLoading,
        isError,
        data: response,
        refetch
    } = useQuery(['notifications', offset, query], () => getNotifications(offset, query), {
        retry: false,
        // keepPreviousData: true,
        // staleTime: 'Infinity'
    });

    const start = offset + 1;
    const end = offset + response?.data?.payload?.length;

    const handlePageClick = data => setOffset(Math.ceil(data.selected * limit));

    const handleSearchInput = (e, callback) => {
        callback(e.target.value);
        setOffset(0);
    };

    const openNotification = useMutation(data => axios.get(`/Notifications/open/notification_id/${data.notification_id}`), {
        onSuccess: refetch
    });

    const showModal = (
        meetingId = '',
        notificationId = '',
        notificationTitle = '',
        notificationDescription = '',
        is_read = '',
    ) => {
        setMeetingId(meetingId);
        setNotificationTitle(notificationTitle);
        setNotificationDescription(notificationDescription);

        // console.log(is_read)

        if (is_read === 'N') openNotification.mutate({ notification_id: notificationId });

        setIsModalVisible(true);
    };


    return (
        <div>
            <h1 className="text-gray-700 text-xl font-bold uppercase mb-5">Notifications</h1>
            <div className="flex justify-between py-5">
                <div className="w-full md:w-4/12 xl:w-3/12 text-sm">
                    <SearchBox
                        value={query}
                        onChange={e => handleSearchInput(e, setQuery)}
                        placeholder="Search Notifications"
                    />
                </div>
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Date', 'Name', 'Activity']} rowCount={limit} />
                    : isError
                        ? <div className="bg-white shadow rounded text-gray-600 text-sm p-5">No results found.</div>
                        : response.data.payload.length > 0
                            ? (
                                <>
                                    <div className="w-full overflow-y-hidden overflow-x-auto mb-5 bg-white shadow rounded-md">
                                        {
                                            response.data.payload.map(meeting => {
                                                const {
                                                    notification_id,
                                                    created_at,
                                                    opened_at,
                                                    is_read,
                                                    first_name,
                                                    last_name,
                                                    meeting_name,
                                                    meeting_id,
                                                    notification_title,
                                                    notification_description,
                                                } = meeting;

                                                const title = <span><strong>{`${first_name} ${last_name}`}</strong> {notification_title} <strong>{meeting_name}</strong></span>;

                                                return (
                                                    <div key={notification_id} className="flex flex-col border-b border-gray-100 last:border-0 p-4 hover:bg-cool-gray-50 cursor-pointer space-y-1" onClick={() => showModal(meeting_id, notification_id, title, notification_description, is_read)}>
                                                        <div className={classnames('text-gray-500 text-sm flex', { 'text-black': !opened_at })}>
                                                            {title}
                                                            {
                                                                !opened_at && <div className="relative">
                                                                    <span className="absolute left-2 top-2 flex h-2 w-2">
                                                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                                                        <span className="relative rounded-full h-2 w-2 bg-blue-400 text-xs text-white flex justify-center items-center z-50"></span>
                                                                    </span>
                                                                </div>
                                                            }
                                                        </div>
                                                        <div className={classnames(
                                                            'text-xs text-gray-400',
                                                            {
                                                                'text-black': !opened_at,
                                                            }
                                                        )}>
                                                            {`${dayjs(created_at).fromNow(true)} ago`}
                                                        </div>
                                                    </div>
                                                );
                                            })
                                        }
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

                                    {/* Create / Update Meeting Modal */}
                                    <Modal visible={isModalVisible} onClose={() => setIsModalVisible(false)} title={notificationTitle}>
                                        <div className="flex flex-col w-full pt-3">
                                            <div className="p-3" dangerouslySetInnerHTML={{__html: notificationDescription}}></div>
                                            <Link to={`/meetings/${meetingId}`} className="ml-auto px-4 py-2 font-medium text-white bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 text-sm mt-3">Join Meeting</Link>
                                        </div>
                                    </Modal>
                                </>
                            )
                            : <div className="bg-white shadow rounded text-gray-600 text-sm p-5">No results found.</div>
            }
        </div >
    );
};

export default Notifications;