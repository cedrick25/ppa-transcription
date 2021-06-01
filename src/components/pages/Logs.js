import { useState } from 'react';
import { useQuery } from 'react-query';
import ReactPaginate from 'react-paginate';
import axios from 'axios';
import dayjs from 'dayjs';
import SearchBox from '../partials/SearchBox';
// import Alert from '../partials/Alert';
// import Modal from '../partials/Modal';
import TableLoader from '../partials/placeholders/TableLoader';

const Logs = () => {
    const limit = 10;
    const [offset, setOffset] = useState(0);
    const [query, setQuery] = useState('');

    const getLogs = (offset, query) => axios.get(`/User_logs/fetchAllUserLogs/limit/${limit}/offset/${offset}/like/${query}`);

    const {
        isLoading,
        isError,
        data: response,
    } = useQuery(['logs', offset, query], () => getLogs(offset, query), {
        retry: false,
        keepPreviousData: true,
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

    return (
        <div>
            <div className="flex justify-between">
                <h1 className="text-gray-700 text-xl font-bold uppercase">Logs</h1>
                <button type="button" className="pl-2 pr-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded cursor-not-allowed flex items-center disabled:opacity-50" disabled>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download
                </button>
            </div>

            <div className="mt-8 mb-4 flex justify-end text-sm">
                <div className="w-full md:w-4/12 xl:w-3/12">
                    <SearchBox
                        value={query}
                        onChange={e => handleSearchInput(e, setQuery)}
                        placeholder="Search Logs"
                    />
                </div>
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
                                        <table className="text-gray-600 w-full text-left bg-white shadow rounded-md text-sm mb-2">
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
                                                            UL_ID,
                                                            UL_CREATED_AT,
                                                            UAD_FNAME,
                                                            UAD_LNAME,
                                                            UL_DESCRIPTION,
                                                        } = meeting;

                                                        return (
                                                            <tr key={UL_ID} className="">
                                                                <td className="px-6 py-3 whitespace-nowrap">{`${dayjs(UL_CREATED_AT).format('MMM DD, YYYY h:mm A')}`}</td>
                                                                <td className="px-6 py-3">{`${UAD_FNAME} ${UAD_LNAME}`}</td>
                                                                <td className="px-6 py-3">{UL_DESCRIPTION}</td>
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
                            : <div>No results found.</div>
            }
        </div >
    );
};

export default Logs;