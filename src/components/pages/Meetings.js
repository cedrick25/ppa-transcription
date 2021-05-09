import { useEffect, useState } from 'react';
import { useQuery, useMutation } from 'react-query';
import ReactPaginate from 'react-paginate';
import axios from 'axios';
import dayjs from 'dayjs';
import Dropdown from '../partials/Dropdown';
import SearchBox from '../partials/SearchBox';

// import Modal from '../partials/Modal';

const Meetings = ({ history }) => {
    const limit = 5;
    const [offset, setOffset] = useState(0);
    const [query, setQuery] = useState('');
    // const [isModalVisible, setIsModalVisible] = useState(false);
    // const [username, setUsername] = useState();
    // const [orders, setOrders] = useState();
    // const [status, setStatus] = useState();

    // const showModal = (username, orders, status) => {
    //     setUsername(username);
    //     setOrders(orders);
    //     setStatus(status);
    //     setIsModalVisible(true);
    // };

    
    const getMeetings = (offset, query) => axios.get(`/Meetings/fetchAllMeetings/limit/${limit}/offset/${offset}/like/${query}`);
    
    const { 
        isLoading, 
        isError, 
        data: response,
        error, 
        // refetch,
    } = useQuery(['orders', offset, query], () => getMeetings(offset, query), { 
        retry: false,
        keepPreviousData : true,
        staleTime: 'Infinity'
    });
    
    const handlePageClick = data => setOffset(Math.ceil(data.selected * limit));

    const handleSearchInput = (e, callback) => {
        // Do not accept spaces
        if (e.currentTarget.value.includes(' '))
            e.currentTarget.value = e.currentTarget.value.replace(/\s/g, '');

        callback(e.target.value);
        setOffset(0);
    };
    
    const joinMeeting = useMutation(data => axios.post(`/Meetings/joinMeeting`, data), {
        onSettled: data => history.replace('/room/' + JSON.parse(data.config.data).M_ID)
    });

    // const deleteOrder = useMutation(data => axios.delete(`/api/orders/${data.orderid}`), {
    //     onSettled: refetch
    // });

    // const updateOrderStatus = useMutation(data => axios.post(`/api/orders/status/${data.orderid}`, { status: data.status }));

    // useEffect(() => console.log(error), [error])

    return (
        <div>
            <div className="flex justify-between">
                <h1 className="text-gray-500 text-xl font-bold uppercase">Meetings</h1>
                <button type="button" className="pl-3 pr-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none">+ New Meeting</button>
            </div>

            <div className="w-full mt-8 mb-4 flex justify-end text-sm">
                <div className="w-full md:w-4/12 xl:w-3/12">
                    <SearchBox
                        value={query}
                        onChange={e => handleSearchInput(e, setQuery)}
                        placeholder="Search Meetings by Name"
                    />
                </div>
            </div>

            {
                isLoading
                    ? (
                        <div>Loading...</div>
                    )
                    : isError
                        ? (
                            // <div>Error: {error.message}</div>
                            <div>No results found.</div>
                        )
                        : response.data.payload.length > 0
                            ? (
                                <>
                                    <div className="w-full overflow-y-hidden overflow-x-auto">
                                        <table className="text-gray-600 w-full text-left bg-white shadow-md rounded-md text-sm mb-5">
                                            <thead className="bg-cool-gray-50 border-b border-gray-100 text-gray-500 uppercase">
                                                <tr>
                                                    <th className="px-6 py-3 font-semibold">Name</th>
                                                    <th className="px-6 py-3 font-semibold">Schedule</th>
                                                    <th className="px-6 py-3 font-semibold">Host</th>
                                                    <th className="px-6 py-3 font-semibold">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    response.data.payload.map(meeting => {
                                                        const {
                                                            M_ID,
                                                            M_SCHEDULE_START,
                                                            M_SCHEDULE_END,
                                                            M_NAME,
                                                            UAD_FNAME,
                                                            UAD_LNAME,
                                                        } = meeting;

                                                        return (
                                                            <tr key={M_ID} className="">
                                                                <td className="px-6 py-3">{M_NAME}</td>
                                                                <td className="px-6 py-3">{`${dayjs(M_SCHEDULE_START).format('MMM DD, YYYY h:mm A')} - ${dayjs(M_SCHEDULE_END).format('MMM DD, YYYY h:mm A')}`}</td>
                                                                <td className="px-6 py-3">{`${UAD_FNAME} ${UAD_LNAME}`}</td>
                                                                <td className="px-6 py-3 flex justify-between">
                                                                    <button type="button" className="px-4 py-1 font-medium text-white bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600" onClick={() => joinMeeting.mutate({ M_ID, UA_ID: 1 })}>Join</button>

                                                                    <Dropdown
                                                                        title={<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                                                            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                                                                        </svg>}
                                                                        dropdownClassName="-mt-7 right-7"
                                                                    >
                                                                        <div className="py-1">
                                                                            <span className="text-gray-700 flex justify-between w-full px-4 py-2 text-sm leading-5 cursor-pointer hover:bg-cool-gray-50" role="menuitem" >Edit</span>
                                                                            <span className="text-gray-700 flex justify-between w-full px-4 py-2 text-sm leading-5 cursor-pointer hover:bg-cool-gray-50" role="menuitem" >Minutes</span>
                                                                        </div>
                                                                    </Dropdown>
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

                                    {/* <Modal visible={isModalVisible} onClose={() => setIsModalVisible(false)} title="Order Details">
                                        <div className="flex flex-col w-full">
                                            <div className="mt-5 w-full flex">
                                                <div className="w-1/2">
                                                    <p className="font-semibold text-sm">Ordered by:</p>
                                                    <p>{username}</p>
                                                </div>
                                                <div className="w-1/2">
                                                    <p className="font-semibold text-sm">Status:</p>
                                                    <p className="capitalize">{status}</p>
                                                </div>
                                            </div>
                                            <div className="my-5 w-full">
                                                <p className="font-semibold text-sm">Orders:</p>
                                                <p dangerouslySetInnerHTML={{__html: orders}}></p>
                                            </div>
                                        </div>
                                    </Modal> */}
                                </>
                            )
                            : <div>No results found.</div>
            }
        </div >
    );
};

export default Meetings;