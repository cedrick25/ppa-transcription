import { useState } from 'react';
import { useQuery } from 'react-query';
import { Link } from 'react-router-dom';
import ReactPaginate from 'react-paginate';
import axios from 'axios';
import dayjs from 'dayjs';
import SearchBox from '../partials/SearchBox';
import TableLoader from '../partials/placeholders/TableLoader';

const Users = () => {
    const limit = 10;
    const [offset, setOffset] = useState(0);
    const [query, setQuery] = useState('');

    const getUsers = (offset, query) => axios.get(`/User_accounts/fetchAllUserAccounts/limit/${limit}/offset/${offset}/like/${query}`);

    const {
        isLoading,
        isError,
        data: response,
    } = useQuery(['users', offset, query], () => getUsers(offset, query), {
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

    return (
        <div>
            <h1 className="text-gray-700 text-xl font-bold uppercase mb-5">Users</h1>
            <div className="flex justify-between py-5">
                <div className="w-full md:w-4/12 xl:w-3/12 text-sm">
                <SearchBox
                        value={query}
                        onChange={e => handleSearchInput(e, setQuery)}
                        placeholder="Search Users"
                    />
                </div>

                <Link to="/users/create" className="pl-2 pr-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    New User
                </Link>
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Name', 'Email', 'Account Type', 'Date Created', 'Actions']} rowCount={limit} />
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
                                                    <th className="px-6 py-3 font-semibold">Email</th>
                                                    <th className="px-6 py-3 font-semibold">Account Type</th>
                                                    <th className="px-6 py-3 font-semibold w-72">Date Created</th>
                                                    <th className="px-6 py-3 font-semibold">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    response.data.payload.map(meeting => {
                                                        const {
                                                            user_account_id,
                                                            first_name,
                                                            last_name,
                                                            email_address,
                                                            user_type_description,
                                                            created_at,
                                                        } = meeting;

                                                        return (
                                                            <tr key={user_account_id} className="">
                                                                <td className="px-6 py-3 capitalize">{`${first_name} ${last_name}`}</td>
                                                                <td className="px-6 py-3">{email_address}</td>
                                                                <td className="px-6 py-3">{user_type_description}</td>
                                                                <td className="px-6 py-3 whitespace-nowrap">{`${dayjs(created_at).format('MMM DD, YYYY h:mm A')}`}</td>
                                                                <td className="px-6 py-3">
                                                                    <div className="flex justify-between items-middle">
                                                                    <Link to={`/users/update/${user_account_id}`} className="px-4 py-1 font-medium text-white bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600">Edit</Link>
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
                            : <div>No results found.</div>
            }
        </div >
    );
};

export default Users;