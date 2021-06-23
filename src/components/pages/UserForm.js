import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useInput } from '../../hooks/input-hook';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import classnames from 'classnames';
import Alert from '../partials/Alert';

const UserForm = () => {
    const { user_id } = useParams();
    const operation = !user_id ? 'Create' : 'Update';
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: firstName, bind: bindFirstName, setValue: setFirstName, reset: resetFirstName } = useInput('');
    const { value: middleName, bind: bindMiddleName, setValue: setMiddleName, reset: resetMiddleName } = useInput('');
    const { value: lastName, bind: bindLastName, setValue: setLastName, reset: resetLastName } = useInput('');
    const { value: userType, bind: bindUserType, setValue: setUserType } = useInput('2');
    const { value: emailAddress, bind: bindEmailAddress, setValue: setEmailAddress, reset: resetEmailAddress } = useInput('');
    const { value: contactNumber, bind: bindContactNumber, setValue: setContactNumber, reset: resetContactNumber } = useInput('');
    const { value: password, bind: bindPassword, reset: resetPassword } = useInput('');
    const { value: passwordConfirmation, bind: bindPasswordConfirmation, reset: resetPasswordConfirmation } = useInput('');

    // const userTypes = useQuery('user_types', () => axios.get('/User_types/fetchAllUsertypes/'));

    useQuery('user', () => axios.get(`/User_Accounts/get/user_account_id/${user_id}`), {
        enabled: typeof user_id !== 'undefined',
        onSuccess: response => {
            const {
                email_address: emailAddress,
                user_type_id: userType,
                first_name: firstName,
                middle_name: middleName,
                last_name: lastName,
                contact_number: contactNumber,
            } = response.data.payload;

            setEmailAddress(emailAddress);
            setUserType(userType);
            setFirstName(firstName);
            setMiddleName(middleName);
            setLastName(lastName);
            setContactNumber(contactNumber);
        },
    });

    const onFormSubmit = e => {
        e.preventDefault();

        const fields = {
            email_address: emailAddress,
            user_type_id: userType,
            first_name: firstName,
            middle_name: middleName,
            last_name: lastName,
            contact_number: contactNumber,
        };

        // Send request to API
        validateForm(() => !user_id
            ? insertUser.mutate({
                password,
                password_confirmation: passwordConfirmation,
                ...fields
            })
            : updateUser.mutate({
                user_account_id: user_id,
                ...fields
            })
        );
    };

    const insertUser = useMutation(userData => axios.post('/User_accounts/insert', userData), {
        onSuccess: () => {
            setStatus('Success');
            setMessage('User Created!');
            resetFirstName();
            resetMiddleName();
            resetLastName();
            setUserType('2');
            resetEmailAddress();
            resetContactNumber();
            resetPassword();
            resetPasswordConfirmation();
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
    
    const updateUser = useMutation(userData => axios.post('/User_accounts/update', userData), {
        onSuccess: () => {
            setStatus('Success');
            setMessage('User Updated!');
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
        // if (!middleName) validationErrors.middleName = 'Middle Name is required';
        if (!lastName) validationErrors.lastName = 'Last Name is required';
        if (!userType) validationErrors.userType = 'User Type is required';
        if (!emailAddress) validationErrors.emailAddress = 'Email Address is required';
        // if (!contactNumber) validationErrors.contactNumber = 'Contact Number is required';
        if (!user_id && !password) validationErrors.password = 'Password is required';
        if (!user_id && !passwordConfirmation) validationErrors.passwordConfirmation = 'Password Confirmation is required';

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    return (
        <div>
            <h1 className="text-gray-700 text-xl font-bold uppercase mb-5">{operation + ' User'}</h1>

            <form action="" onSubmit={onFormSubmit}>
                <div className="w-full md:w-9/12 lg:w-7/12 flex flex-col text-sm">
                    {message && <Alert type={status.toLocaleLowerCase()} title={status} showIcon={false}>{message}</Alert>}
                    <div className="md:flex md:space-x-5">
                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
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
                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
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
                    </div>
                    <div className="md:flex md:space-x-5">
                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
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
                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label htmlFor="user_type" className="font-semibold text-gray-500">User Type</label>
                            <select name="user_type"
                                className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                    'border-red-400 outline-none shadow-none': errors.userType
                                })}
                                {...bindUserType}
                            >
                                <option value="2">User</option>
                                <option value="1">Admin</option>
                            </select>
                            <p className="text-red-500 text-xs font-semibold">{errors.userType}</p>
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
                    {
                        !user_id
                            ? <div className="md:flex md:space-x-5">
                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                    <label htmlFor="password" className="font-semibold text-gray-500">Password</label>
                                    <input type="password"
                                        name="password"
                                        className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                            'border-red-400 outline-none shadow-none': errors.password
                                        })}
                                        {...bindPassword}
                                        placeholder="***************"
                                        autoComplete="off"
                                        autoCapitalize="off"
                                        required
                                    />
                                    <p className="text-red-500 text-xs font-semibold">{errors.password}</p>
                                </div>
                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                    <label htmlFor="password_confirmation" className="font-semibold text-gray-500">Re-type Password</label>
                                    <input type="password"
                                        name="password_confirmation"
                                        className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                            'border-red-400 outline-none shadow-none': errors.passwordConfirmation
                                        })}
                                        {...bindPasswordConfirmation}
                                        placeholder="***************"
                                        autoComplete="off"
                                        autoCapitalize="off"
                                        required
                                    />
                                    <p className="text-red-500 text-xs font-semibold">{errors.passwordConfirmation}</p>
                                </div>
                            </div>
                            : ''
                    }

                    <div className="md:flex md:space-x-5 justify-end">
                        <div className="w-full md:w-4/12 lg:w-3/12">
                            <button type="submit" className="w-full py-2 mt-6 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none" onClick={() => setMessage('')}>
                                {operation}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div >
    );
};

export default UserForm;