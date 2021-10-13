import { useState } from 'react';
import { useQuery } from 'react-query';
import { Link } from 'react-router-dom';
import axios from 'axios';
import PencilAltIcon from '../partials/icons/PencilAlt';
import LockOpen from '../partials/icons/LockOpen';

const AccountSettings = ({ history }) => {

    const [details, setDetails] = useState('');
    const profile = useQuery('profile', () => axios.get(`/User_accounts/profile`), {
        onSuccess: response => {
            const {
                first_name,
                middle_name,
                last_name,
                office_name,
                position_name,
                email_address,
                contact_number,
            } = response.data.payload;

            setDetails(
                <div className="flex flex-col">
                    <div className="text-xs text-gray-600 tracking-wide">Name</div>
                    <div className="text-sm mt-1 ml-3 font-semibold text-gray-800">{`${last_name}, ${first_name} ${middle_name}`}</div>
                    <div className="text-xs text-gray-600 tracking-wide mt-4">Position</div>
                    <div className="text-sm mt-1 ml-3 font-semibold text-gray-800">{position_name}</div>
                    <div className="text-xs text-gray-600 tracking-wide mt-4">Office</div>
                    <div className="text-sm mt-1 ml-3 font-semibold text-gray-800">{office_name}</div>
                    <div className="text-xs text-gray-600 tracking-wide mt-4">Email Address</div>
                    <div className="text-sm mt-1 ml-3 font-semibold text-gray-800">{email_address}</div>
                    <div className="text-xs text-gray-600 tracking-wide mt-4">Contact Number</div>
                    <div className="text-sm mt-1 ml-3 font-semibold text-gray-800">{contact_number || 'N/A'}</div>
                    <div className="flex justify-evenly space-x-3 mt-10">
                        <Link to="account-settings/update-profile" className="p-1 flex items-center uppercase font-semibold bg-white text-light-blue-400 hover:text-light-blue-600 focus:outline-none">
                            <PencilAltIcon className="h-4 w-4 mr-1"/>
                            <small>Update Profile</small>
                        </Link>
                        <Link to="account-settings/change-password" className="p-1 flex items-center uppercase font-semibold bg-white text-light-blue-400 hover:text-light-blue-600 focus:outline-none">
                            <LockOpen className="h-4 w-4 mr-1"/>
                            <small>Change Password</small>
                        </Link>
                    </div>
                </div>
            );
        },
        onError: () => history.replace('/meetings'),
    });

    return (
        <div>
            <h1 className="text-gray-700 text-xl font-bold uppercase mb-5">Account Settings</h1>
            <div className="w-full md:w-9/12 lg:w-7/12 h-full overflow-x-hidden overflow-y-auto bg-white shadow rounded-md mt-10 flex flex-col">
                <div className="p-5">
                    {
                        profile.isLoading
                            ? <div className="text-gray-600 text-sm">Loading...</div>
                            : profile.isError
                                ? <div className="text-gray-600 text-sm">No results found.</div>
                                : <div>{details || 'Loading...' }</div>
                    }
                </div>
            </div>
        </div >
    );
};

export default AccountSettings;