import { useState, useContext } from 'react';
import { useQuery } from 'react-query';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import ReactPaginate from 'react-paginate';
import axios from 'axios';
import dayjs from 'dayjs';
import Dropdown from '../partials/Dropdown';
import SearchBox from '../partials/SearchBox';
import TableLoader from '../partials/placeholders/TableLoader';
import PlusIcon from '../partials/icons/Plus';

const Meetings = () => {
    const limit = 10;
    const [offset, setOffset] = useState(0);
    const [query, setQuery] = useState('');

    const [auth,] = useContext(AuthContext);
    const isAdmin = auth.user.user_type === '1';

    const getMeetings = (offset, query) => axios.get(`/Meetings/get/limit/${limit}/offset/${offset}/like/${query}`);

    const {
        isLoading,
        isError,
        data: response,
    } = useQuery(['meetings', offset, query], () => getMeetings(offset, query), {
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
                    <PlusIcon className="h-5 w-5 mr-2"/>
                    New Meeting
                </Link>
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
                                                                        <Link to={`meetings/${meeting_id}`} className="px-4 py-1 font-medium text-white bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600">Join</Link>
                                                                    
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
                                                                                    <Link to={`/meetings/update/${meeting_id}`} className="text-gray-700 flex justify-between w-full px-4 py-1 text-sm leading-5 cursor-pointer hover:bg-cool-gray-50 focus:outline-none">Edit</Link>
                                                                                    <Link to={`/meetings/${meeting_id}/transcript`} className="text-gray-700 flex justify-between w-full px-4 py-1 text-sm leading-5 cursor-pointer hover:bg-cool-gray-50 focus:outline-none" >Transcript</Link>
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
                            : <div>No results found.</div>
            }
        </div >
    );
};

export default Meetings;