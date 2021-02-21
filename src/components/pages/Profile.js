import { useState } from 'react';
import { useQuery } from 'react-query';
import axios from 'axios';

import numberFormat from '../../utils/numberFormat';

const Profile = () => {
    const [usernameCopied, setUsernameCopied] = useState(false);
    const [addressCopied, setAddressCopied] = useState(false);
    const { isLoading, isError, data: response } = useQuery('profile', () => axios.get('/api/user/profile'));

    return (
        <div className="px-3 py-20 md:px-0 md:pt-0">
            <div className="my-auto px-5 py-3 lg:px-16 w-full">
                {
                    isLoading 
                        ? <p className="my-4 text-black dark:text-white">Loading...</p>
                        : isError
                            ? <p className="my-4 text-black dark:text-white">Something went wrong.</p>
                            : <>
                                <p className="mt-3 font-medium text-warm-gray-600 dark:text-gray-400">Username  <small className="text-xs">({ usernameCopied ? 'Copied!' : 'Click to copy'})</small></p>
                                <p className=" text-gt-blue-400 dark:text-gt-blue-300 font-bold cursor-pointer" onClick={() => { navigator.clipboard.writeText(response?.data?.username); setUsernameCopied(true); }}>{response?.data?.username}</p>

                                <p className="mt-3 font-medium text-warm-gray-600 dark:text-gray-400">Role</p>
                                <p className=" text-gt-blue-400 dark:text-gt-blue-300 font-bold capitalize">{response?.data?.role}</p>

                                <p className="mt-3 font-medium text-warm-gray-600 dark:text-gray-400">Balance</p>
                                <div className="flex text-xl">
                                    <span className=" text-gt-blue-400 dark:text-gt-blue-300 font-bold">{numberFormat(response?.data?.balance || 0)}</span>
                                    <span className="mt-auto font-medium text-sm text-warm-gray-500 dark:text-gray-300 ml-1">Pts</span>
                                </div>
                                
                                <p className="mt-3 font-medium text-warm-gray-600 dark:text-gray-400">Wallet Address <small className="text-xs">({ addressCopied ? 'Copied!' : 'Click to copy'})</small></p>
                                <p className=" text-gt-blue-400 dark:text-gt-blue-300 font-bold cursor-pointer" onClick={() => { navigator.clipboard.writeText(response?.data?.walletAddress); setAddressCopied(true); }}>{response?.data?.walletAddress}</p>
                                
                            </>
                }
            </div>
        </div>
    );
};

export default Profile;