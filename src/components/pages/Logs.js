import { useState } from 'react';
import { useQuery } from 'react-query';
import ReactPaginate from 'react-paginate';
import axios from 'axios';
import dayjs from 'dayjs';
import SearchBox from '../partials/SearchBox';
// import Alert from '../partials/Alert';
import Modal from '../partials/Modal';
import TableLoader from '../partials/placeholders/TableLoader';
import DownloadIcon from '../partials/icons/Download';
import { CSVLink } from 'react-csv';

const Logs = () => {
    const limit = 10;
    const [offset, setOffset] = useState(0);
    const [query, setQuery] = useState('');
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [data, setData] = useState([]);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const getLogs = (offset, query) => axios.get(`/User_logs/get/limit/${limit}/offset/${offset}/like/${query}`);

    const {
        isLoading,
        isError,
        data: response,
    } = useQuery(['logs', offset, query], () => getLogs(offset, query), {
        retry: false,
        keepPreviousData: true,
        staleTime: 'Infinity'
    });

    const start = offset + 1;
    const end = offset + response?.data?.payload?.length;

    const handlePageClick = data => setOffset(Math.ceil(data.selected * limit));

    const handleSearchInput = (e, callback) => {
        callback(e.target.value);
        setOffset(0);
    };

    const exportLogs = (start, end) => axios.get(`/User_logs/get/start/${start}/end/${end}`);

    useQuery(['export', startDate, endDate], () => exportLogs(startDate, endDate), {
        retry: false,
        onSuccess: response => {
            setData(response?.data?.payload?.map(row => ({
                'Date and Time': row.created_at,
                'Name'         : row.first_name + ' ' + row.last_name,
                'Activity'     : row.user_log_description,
            })));
        },
        onError: () => {
            setData([])
            console.log(data)
        },
    });

    return (
        <div>
            <h1 className="text-gray-700 text-xl font-bold uppercase mb-5">Logs</h1>
            <div className="flex justify-between py-5">
                <div className="w-full md:w-4/12 xl:w-3/12 text-sm">
                    <SearchBox
                        value={query}
                        onChange={e => handleSearchInput(e, setQuery)}
                        placeholder="Search Logs"
                    />
                </div>

                <button type="button" onClick={() => setIsModalVisible(true)} className="pl-2 pr-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded flex items-center">
                    <DownloadIcon className="h-5 w-5 mr-2" />
                    Download
                </button>
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Date', 'Name', 'Activity']} rowCount={limit} />
                    : isError
                        ? <div className="bg-white shadow rounded text-gray-600 text-sm p-5">No results found.</div>
                        : response.data.payload.length > 0
                            ? (
                                <>
                                    <div className="w-full overflow-y-hidden overflow-x-auto mb-5 pb-5">
                                        <table className="text-gray-600 w-full text-left bg-white shadow rounded-md text-sm">
                                            <thead className="bg-cool-gray-50 border-b border-gray-100 text-gray-500 uppercase">
                                                <tr>
                                                    <th className="px-6 py-3 font-semibold">Date</th>
                                                    <th className="px-6 py-3 font-semibold">Name</th>
                                                    <th className="px-6 py-3 font-semibold">Activity</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    response.data.payload.map(meeting => {
                                                        const {
                                                            user_log_id,
                                                            created_at,
                                                            first_name,
                                                            last_name,
                                                            user_log_description,
                                                        } = meeting;

                                                        return (
                                                            <tr key={user_log_id} className="">
                                                                <td className="px-6 py-3 whitespace-nowrap">{`${dayjs(created_at).format('MMM DD, YYYY h:mm A')}`}</td>
                                                                <td className="px-6 py-3">{`${first_name} ${last_name}`}</td>
                                                                <td className="px-6 py-3">{user_log_description}</td>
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

            {/* Export Logs Modal */}
            <Modal visible={isModalVisible} onClose={() => setIsModalVisible(false)} title="Download Logs">
                <div className="flex flex-col w-full pt-3">
                    <label className="font-semibold text-gray-700 text-sm my-2">Filter by Date Range</label>
                    <div className="flex space-x-5">
                        <div className="w-full md:w-1/2">
                            <input type="date" className="text-sm text-black bg-gray-100 relative w-full border-0 placeholder-gray-400 rounded px-3 py-2 mt-2 ease-linear transition-all duration-150 shadow focus:outline-none focus:ring" name="start_date" id="start_date" value={startDate} onChange={e => setStartDate(e.target.value)} required />
                            <label htmlFor="start_date" className="font-semibold text-gray-500 text-xs mt-1 ml-1">Start Date</label>
                        </div>
                        <div className="w-full md:w-1/2">
                            <input type="date" className="text-sm text-black bg-gray-100 relative w-full border-0 placeholder-gray-400 rounded px-3 py-2 mt-2 ease-linear transition-all duration-150 shadow focus:outline-none focus:ring" name="end_date" min={startDate} id="end_date" value={endDate} onChange={e => setEndDate(e.target.value)} required />
                            <label htmlFor="end_date" className="font-semibold text-gray-500 text-xs mt-1 ml-1">End Date</label>
                        </div>
                    </div>
                    <div className="mt-5 flex justify-evenly">
                        <button type="reset" className="px-4 py-2 font-medium text-white bg-gray-400 focus:outline-none rounded hover:bg-gray-500 text-sm" onClick={() => { setStartDate(''); setEndDate(''); }}>Reset Filter</button>
                        {
                            data.length > 0
                            ? <CSVLink 
                                data={data} 
                                filename={"activity-logs.csv"}
                                className="px-4 py-2 font-medium text-white bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 text-sm"
                                
                            >
                                Download Logs
                            </CSVLink>
                            : <button type="button" className="px-4 py-2 font-medium text-white bg-light-blue-500 opacity-50 cursor-not-allowed focus:outline-none rounded text-sm" disabled>No results found</button>
                        }
                        
                    </div>
                </div>
            </Modal>
        </div >
    );
};

export default Logs;