import { useState } from 'react';
import { useQuery } from 'react-query';
import { useParams } from "react-router-dom";
// import ReactPaginate from 'react-paginate';
import axios from 'axios';
import dayjs from 'dayjs';
// import Dropdown from '../partials/Dropdown';

// import Modal from '../partials/Modal';

const Room = ({ history }) => {
    const { meeting_id } = useParams();
    const pageSize = 5;
    const [page,] = useState(1);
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

    const getOrders = pageNo => {
        const params = {
            pageSize,
            pageNo,
            M_ID: meeting_id
        };

        return axios.post('/Meetings/listAllTranscription', params);
    };

    const { isLoading, isError, data: response, error, 
        // refetch 
    } = useQuery(['orders', page], () => getOrders(page));

    // const joinMeeting = useMutation(data => axios.post(`/Meetings/joinMeeting`, data), {
    //     onSettled: data => history.replace('/room/' + JSON.parse(data.config.data).M_ID)
    // });

    // const deleteOrder = useMutation(data => axios.delete(`/api/orders/${data.orderid}`), {
    //     onSettled: refetch
    // });

    // const updateOrderStatus = useMutation(data => axios.post(`/api/orders/status/${data.orderid}`, { status: data.status }));

    return (
        <div className="flex flex-col">
            <div className="flex justify-between">
                <h1 className="text-gray-500 text-xl font-bold uppercase">Room</h1>
                <button type="button" className="px-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none">Start</button>
            </div>

            <div className="flex flex-col md:flex-row flex-grow mt-12">
                <div className="w-full md:w-5/12 lg:4/12 xl:w-3/12 h-full overflow-x-hidden overflow-y-auto bg-white shadow-md rounded-md mr-5 mb-5 flex flex-col">
                    <div className="bg-cool-gray-50 border-b border-gray-100 text-gray-500 uppercase p-3 font-semibold text-sm">Participants</div>
                    <div className="p-3">
                        {
                            isLoading
                                ? <div>Loading...</div>
                                : isError
                                    ? <div>Error: {error.message}</div>
                                    : response.data.payload.length > 0
                                        ? response.data.payload.map(meeting => {
                                            const {
                                                S_ID,
                                                UAD_FNAME,
                                                UAD_LNAME,
                                            } = meeting;

                                            return (
                                                <div key={S_ID} className="flex flex-col py-1 text-xs">
                                                    <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                </div>
                                            );
                                        })
                                        : <div>No results found.</div>
                        }
                    </div>
                </div>
                <div className="w-full md:w-7/12 lg:8/12 xl:w-9/12 max-h-full overflow-x-hidden overflow-y-auto bg-white shadow-md rounded-md">
                    {
                        isLoading
                            ? <div>Loading...</div>
                            : isError
                                ? <div>Error: {error.message}</div>
                                : response.data.payload.length > 0
                                    ? response.data.payload.map(meeting => {
                                        const {
                                            S_ID,
                                            S_CREATED_AT,
                                            S_TRANSCRIPTION,
                                            UAD_FNAME,
                                            UAD_LNAME,
                                        } = meeting;

                                        return (
                                            <>
                                                <div key={S_ID} className="flex flex-col border-b border-cool-gray-100 p-3 text-sm last:border-b-0">
                                                    <div className="flex text-xs">
                                                        <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                        <span className="ml-3 text-gray-400">{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</span>
                                                    </div>
                                                    <span className="w-full my-3">{S_TRANSCRIPTION}</span>
                                                </div>
                                                <div key={S_ID} className="flex flex-col border-b border-cool-gray-100 p-3 text-sm last:border-b-0">
                                                    <div className="flex text-xs">
                                                        <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                        <span className="ml-3 text-gray-400">{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</span>
                                                    </div>
                                                    <span className="w-full my-3">{S_TRANSCRIPTION}</span>
                                                </div>
                                                <div key={S_ID} className="flex flex-col border-b border-cool-gray-100 p-3 text-sm last:border-b-0">
                                                    <div className="flex text-xs">
                                                        <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                        <span className="ml-3 text-gray-400">{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</span>
                                                    </div>
                                                    <span className="w-full my-3">{S_TRANSCRIPTION}</span>
                                                </div>
                                                <div key={S_ID} className="flex flex-col border-b border-cool-gray-100 p-3 text-sm last:border-b-0">
                                                    <div className="flex text-xs">
                                                        <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                        <span className="ml-3 text-gray-400">{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</span>
                                                    </div>
                                                    <span className="w-full my-3">{S_TRANSCRIPTION}</span>
                                                </div>
                                                <div key={S_ID} className="flex flex-col border-b border-cool-gray-100 p-3 text-sm last:border-b-0">
                                                    <div className="flex text-xs">
                                                        <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                        <span className="ml-3 text-gray-400">{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</span>
                                                    </div>
                                                    <span className="w-full my-3">{S_TRANSCRIPTION}</span>
                                                </div>
                                                <div key={S_ID} className="flex flex-col border-b border-cool-gray-100 p-3 text-sm last:border-b-0">
                                                    <div className="flex text-xs">
                                                        <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                        <span className="ml-3 text-gray-400">{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</span>
                                                    </div>
                                                    <span className="w-full my-3">{S_TRANSCRIPTION}</span>
                                                </div>
                                                <div key={S_ID} className="flex flex-col border-b border-cool-gray-100 p-3 text-sm last:border-b-0">
                                                    <div className="flex text-xs">
                                                        <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                        <span className="ml-3 text-gray-400">{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</span>
                                                    </div>
                                                    <span className="w-full my-3">{S_TRANSCRIPTION}</span>
                                                </div>
                                                <div key={S_ID} className="flex flex-col border-b border-cool-gray-100 p-3 text-sm last:border-b-0">
                                                    <div className="flex text-xs">
                                                        <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                        <span className="ml-3 text-gray-400">{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</span>
                                                    </div>
                                                    <span className="w-full my-3">{S_TRANSCRIPTION}</span>
                                                </div>
                                                <div key={S_ID} className="flex flex-col border-b border-cool-gray-100 p-3 text-sm last:border-b-0">
                                                    <div className="flex text-xs">
                                                        <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                        <span className="ml-3 text-gray-400">{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</span>
                                                    </div>
                                                    <span className="w-full my-3">{S_TRANSCRIPTION}</span>
                                                </div>
                                                <div key={S_ID} className="flex flex-col border-b border-cool-gray-100 p-3 text-sm last:border-b-0">
                                                    <div className="flex text-xs">
                                                        <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                        <span className="ml-3 text-gray-400">{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</span>
                                                    </div>
                                                    <span className="w-full my-3">{S_TRANSCRIPTION}</span>
                                                </div>
                                                <div key={S_ID} className="flex flex-col border-b border-cool-gray-100 p-3 text-sm last:border-b-0">
                                                    <div className="flex text-xs">
                                                        <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                        <span className="ml-3 text-gray-400">{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</span>
                                                    </div>
                                                    <span className="w-full my-3">{S_TRANSCRIPTION}</span>
                                                </div>
                                                <div key={S_ID} className="flex flex-col border-b border-cool-gray-100 p-3 text-sm last:border-b-0">
                                                    <div className="flex text-xs">
                                                        <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                        <span className="ml-3 text-gray-400">{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</span>
                                                    </div>
                                                    <span className="w-full my-3">{S_TRANSCRIPTION}</span>
                                                </div>
                                                <div key={S_ID} className="flex flex-col border-b border-cool-gray-100 p-3 text-sm last:border-b-0">
                                                    <div className="flex text-xs">
                                                        <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                        <span className="ml-3 text-gray-400">{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</span>
                                                    </div>
                                                    <span className="w-full my-3">{S_TRANSCRIPTION}</span>
                                                </div>
                                                <div key={S_ID} className="flex flex-col border-b border-cool-gray-100 p-3 text-sm last:border-b-0">
                                                    <div className="flex text-xs">
                                                        <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                        <span className="ml-3 text-gray-400">{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</span>
                                                    </div>
                                                    <span className="w-full my-3">{S_TRANSCRIPTION}</span>
                                                </div>
                                                <div key={S_ID} className="flex flex-col border-b border-cool-gray-100 p-3 text-sm last:border-b-0">
                                                    <div className="flex text-xs">
                                                        <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                        <span className="ml-3 text-gray-400">{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</span>
                                                    </div>
                                                    <span className="w-full my-3">{S_TRANSCRIPTION}</span>
                                                </div>
                                                <div key={S_ID} className="flex flex-col border-b border-cool-gray-100 p-3 text-sm last:border-b-0">
                                                    <div className="flex text-xs">
                                                        <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                        <span className="ml-3 text-gray-400">{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</span>
                                                    </div>
                                                    <span className="w-full my-3">{S_TRANSCRIPTION}</span>
                                                </div>
                                                <div key={S_ID} className="flex flex-col border-b border-cool-gray-100 p-3 text-sm last:border-b-0">
                                                    <div className="flex text-xs">
                                                        <span className="font-semibold uppercase">{`${UAD_FNAME} ${UAD_LNAME}`}</span>
                                                        <span className="ml-3 text-gray-400">{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</span>
                                                    </div>
                                                    <span className="w-full my-3">{S_TRANSCRIPTION}</span>
                                                </div>

                                            </>
                                        );
                                    })
                                    : <div>No results found.</div>
                    }
                </div>
            </div>
        </div >
    );
};

export default Room;