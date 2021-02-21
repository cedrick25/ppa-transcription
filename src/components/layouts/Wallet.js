import { Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import axios from 'axios';

import numberFormat from '../../utils/numberFormat';

const Wallet = () => {
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
    const dateObj = new Date();
    const month   = monthNames[dateObj.getMonth()];
    const day     = String(dateObj.getDate()).padStart(2, '0');
    const year    = dateObj.getFullYear();
    const today   = `${month} ${day}, ${year}`;

    const { isLoading, isError, data: response } = useQuery('profile', () => axios.get('/api/wallet/balance'));

    return (
        <div className="m-auto bg-white dark:bg-gray-700 mt-4 rounded-2xl shadow-md px-4 pt-3">
            <div className="border-b-2 pb-1 flex">
                <span className="align-self-start font-medium text-warm-gray-500 dark:text-gray-200">Available Points</span>
                <span className="ml-auto text-xs text-warm-gray-500 dark:text-white">{today}</span>
            </div>
            <div className="flex py-2">
                {
                    isLoading 
                        ? <p className="my-4 text-black dark:text-white">Loading...</p>
                        : isError
                            ? <p className="my-4 text-black dark:text-white">Something went wrong.</p>
                            : <>
                                <div className="flex my-2">
                                    <span className="text-5xl text-gt-blue-400 dark:text-gt-blue-300 font-bold">{numberFormat(response?.data?.balance || 0)}</span>
                                    <span className="mt-auto font-medium text-warm-gray-500 dark:text-gray-300 ml-1">Pts</span>
                                </div>
                                <div className="flex flex-col ml-auto">
                                    <Link to="/cash-in" className="w-full px-3 py-1 text-white text-center text-sm bg-gt-blue-400 rounded-full focus:outline-none hover:bg-gt-blue-500">Cash in</Link>
                                    <Link to="/cash-out" className="w-full mt-1 px-3 py-1 text-white text-center text-sm bg-gt-blue-400 rounded-full focus:outline-none hover:bg-gt-blue-500">Cash out</Link>
                                </div>
                            </>
                }
            </div>
        </div>
    );
};

export default Wallet;