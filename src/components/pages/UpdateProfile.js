import { useState } from 'react';
import { useInput } from '../../hooks/input-hook';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import classnames from 'classnames';
import Alert from '../partials/Alert';

const UpdateProfile = ({ history }) => {
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: firstName, bind: bindFirstName, setValue: setFirstName } = useInput('');
    const { value: middleName, bind: bindMiddleName, setValue: setMiddleName } = useInput('');
    const { value: lastName, bind: bindLastName, setValue: setLastName } = useInput('');
    const { value: emailAddress, bind: bindEmailAddress, setValue: setEmailAddress } = useInput('');
    const { value: contactNumber, bind: bindContactNumber, setValue: setContactNumber } = useInput('');

    useQuery('user', () => axios.get('/User_Accounts/profile'), {
        retry: false,
        onSuccess: response => {
            const {
                first_name: firstName,
                middle_name: middleName,
                last_name: lastName,
                email_address: emailAddress,
                contact_number: contactNumber,
            } = response.data.payload;

            setEmailAddress(emailAddress);
            setFirstName(firstName);
            setMiddleName(middleName);
            setLastName(lastName);
            setContactNumber(contactNumber);
        },
        onError: () => history.replace('/meetings'),
    });

    const onFormSubmit = e => {
        e.preventDefault();

        const fields = {
            email_address: emailAddress,
            first_name: firstName,
            middle_name: middleName,
            last_name: lastName,
            contact_number: contactNumber,
        };

        // Send request to API
        validateForm(() => 
            updateProfile.mutate({
                ...fields
            })
        );
    };

    const updateProfile = useMutation(userData => axios.post('/User_accounts/updateProfile', userData), {
        onSuccess: () => {
            setStatus('Success');
            setMessage('Profile Updated!');
        },
        onError: error => {
            const { errors, message } = error.response.data;

            setStatus('Error');
            setMessage(errors
                ? Object.values(errors)
                : [message]
            );
        },
    });

    const validateForm = callback => {
        const validationErrors = {};

        if (!firstName) validationErrors.firstName = 'First Name is required';
        if (!lastName) validationErrors.lastName = 'Last Name is required';
        if (!emailAddress) validationErrors.emailAddress = 'Email Address is required';

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    return (
        <div>
            <h1 className="text-gray-700 text-xl font-bold uppercase mb-5">Update Profile</h1>

            <form action="" onSubmit={onFormSubmit}>
                <div className="w-full md:w-9/12 lg:w-7/12 flex flex-col text-sm">
                    {message && <Alert type={status.toLocaleLowerCase()} title={status} showIcon={false}>{message}</Alert>}
                    <div className="md:flex md:space-x-5">
                        <div className="w-full md:w-1/3 flex flex-col space-y-2 mt-3">
                            <label htmlFor="first_name" className="font-semibold text-gray-500">First Name</label>
                            <input type="text"
                                name="first_name"
                                className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                    'border-red-400 outline-none shadow-none': errors.firstName
                                })}
                                {...bindFirstName}
                                placeholder="Juan"
                                autoComplete="off"
                                autoCapitalize="off"
                                required
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p>
                        </div>
                        <div className="w-full md:w-1/3 flex flex-col space-y-2 mt-3">
                            <label htmlFor="middle_name" className="font-semibold text-gray-500">Middle Name</label>
                            <input type="text"
                                name="middle_name"
                                className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                    'border-red-400 outline-none shadow-none': errors.middleName
                                })}
                                {...bindMiddleName}
                                placeholder="Dela"
                                autoComplete="off"
                                autoCapitalize="off"
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.middleName}</p>
                        </div>
                        <div className="w-full md:w-1/3 flex flex-col space-y-2 mt-3">
                            <label htmlFor="last_name" className="font-semibold text-gray-500">Last Name</label>
                            <input type="text"
                                name="last_name"
                                className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                    'border-red-400 outline-none shadow-none': errors.lastName
                                })}
                                {...bindLastName}
                                placeholder="Cruz"
                                autoComplete="off"
                                autoCapitalize="off"
                                required
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.lastName}</p>
                        </div>
                    </div>
                    <div className="md:flex md:space-x-5">
                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label htmlFor="email_address" className="font-semibold text-gray-500">E-mail Address</label>
                            <input type="text"
                                name="email_address"
                                className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                    'border-red-400 outline-none shadow-none': errors.emailAddress
                                })}
                                {...bindEmailAddress}
                                placeholder="user@probation.gov.ph"
                                autoComplete="off"
                                autoCapitalize="off"
                                required
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.emailAddress}</p>
                        </div>
                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label htmlFor="contact_number" className="font-semibold text-gray-500">Contact Number</label>
                            <input type="tel"
                                name="contact_number"
                                className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                    'border-red-400 outline-none shadow-none': errors.contactNumber
                                })}
                                {...bindContactNumber}
                                placeholder="0912 345 6789"
                                maxLength="11"
                                autoComplete="off"
                                autoCapitalize="off"
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.contactNumber}</p>
                        </div>
                    </div>

                    <div className="md:flex md:space-x-5 justify-end">
                        <div className="w-full md:w-4/12 lg:w-3/12">
                            <button type="submit" className="w-full py-2 mt-6 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none" onClick={() => setMessage('')}>
                                Update
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div >
    );
};

export default UpdateProfile;