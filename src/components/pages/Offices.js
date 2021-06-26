import { useState } from 'react';
import { useQuery, useMutation } from 'react-query';
import { Link } from 'react-router-dom';
import ReactPaginate from 'react-paginate';
import axios from 'axios';
import dayjs from 'dayjs';
import SearchBox from '../partials/SearchBox';
import TableLoader from '../partials/placeholders/TableLoader';
import PlusIcon from '../partials/icons/Plus';
import Modal from '../partials/Modal';
import { alertIcon } from '../partials/Alert';

const Offices = () => {
    const limit = 10;
    const [offset, setOffset] = useState(0);
    const [query, setQuery] = useState('');

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [modalState, setModalState] = useState('CONFIRM');
    const [officeId, setOfficeId] = useState('');
    const [errors, setErrors] = useState('');

    const getOffices = (offset, query) => axios.get(`/Field_office/get/limit/${limit}/offset/${offset}/like/${query}`);

    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(['offices', offset, query], () => getOffices(offset, query), {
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

    const deleteOffice = useMutation(data => axios.post(`/Field_office/delete`, data), {
        onSuccess: () => {
            setModalState('SUCCESS');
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
        'CONFIRM': <>
            <div className="mx-auto mb-5 transform scale-150">
                {alertIcon('warning')}
            </div>
            <div className="text-center">
                <div className="text-3xl font-semibold">Are you sure?</div>
                <div className="mt-3">Are you sure you want to delete this Office?</div>
            </div>
            <div className="flex justify-center space-x-5 mt-8">
                <button onClick={() => deleteOffice.mutate({ office_id: officeId})} className="px-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none">Delete</button>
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
        'SUCCESS': <>
            <div className="mx-auto mb-5 transform scale-150">
                {alertIcon('success')}
            </div>
            <div className="text-center">
                <div className="text-3xl font-semibold">Success!</div>
                <div className="mt-3">Office Deleted.</div>
            </div>
            <button onClick={() => setIsModalVisible(false)} className="mx-auto mt-8 px-7 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none">OK</button>
        </>,
    };

    const showConfirmation = officeId => {
        setOfficeId(officeId);
        setModalState('CONFIRM');

        setIsModalVisible(true);
    };

    return (
        <div>
            <h1 className="text-gray-700 text-xl font-bold uppercase mb-5">Offices</h1>
            <div className="flex justify-between py-5">
                <div className="w-full md:w-4/12 xl:w-3/12 text-sm">
                    <SearchBox
                        value={query}
                        onChange={e => handleSearchInput(e, setQuery)}
                        placeholder="Search Offices"
                    />
                </div>

                <Link to="/offices/create" className="pl-2 pr-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none flex items-center">
                    <PlusIcon className="h-5 w-5 mr-2" />
                    New Office
                </Link>
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Name', 'Region', 'Date Created', '']} rowCount={limit} />
                    : isError
                        ? <div className="bg-white shadow rounded text-gray-600 text-sm p-5">No results found.</div>
                        : response.data.payload.length > 0
                            ? (
                                <>
                                    <div className="w-full overflow-y-hidden overflow-x-auto mb-5 pb-5">
                                        <table className="text-gray-600 w-full text-left bg-white shadow rounded-md text-sm mb-2">
                                            <thead className="bg-cool-gray-50 border-b border-gray-100 text-gray-500 uppercase">
                                                <tr>
                                                    <th className="px-6 py-3 font-semibold">Name</th>
                                                    <th className="px-6 py-3 font-semibold">Region</th>
                                                    <th className="px-6 py-3 font-semibold">Date Created</th>
                                                    <th className="px-6 py-3 font-semibold"></th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    response.data.payload.map(office => {
                                                        const {
                                                            office_id,
                                                            office_name,
                                                            region_name,
                                                            created_at,
                                                        } = office;

                                                        return (
                                                            <tr key={office_id} className="">
                                                                <td className="px-6 py-3 capitalize">{office_name}</td>
                                                                <td className="px-6 py-3 capitalize">{region_name}</td>
                                                                <td className="px-6 py-3 whitespace-nowrap">{`${dayjs(created_at).format('MMM DD, YYYY h:mm A')}`}</td>
                                                                <td className="px-6 py-3">
                                                                    <div className="flex space-x-3 justify-end items-middle">
                                                                        <Link to={`/offices/update/${office_id}`} className="p-1 flex items-center uppercase font-semibold bg-white text-light-blue-400 hover:text-light-blue-600 focus:outline-none">
                                                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                                            </svg>
                                                                            <small>Edit</small>
                                                                        </Link>
                                                                        <button onClick={() => showConfirmation(office_id)} className="p-1 flex items-center uppercase font-semibold bg-white text-red-400 hover:text-red-600 focus:outline-none">
                                                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                                                                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                                                            </svg>
                                                                            <small>Delete</small>
                                                                        </button>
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

                                    <Modal visible={isModalVisible} onClose={() => setIsModalVisible(false)} title="">
                                        <div className="flex flex-col w-full pt-3">
                                            {states[modalState]}
                                        </div>
                                    </Modal>
                                </>
                            )
                            : <div>No results found.</div>
            }
        </div >
    );
};

export default Offices;