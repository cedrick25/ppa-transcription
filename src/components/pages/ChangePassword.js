import { useState } from 'react';
import { useInput } from '../../hooks/input-hook';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import classnames from 'classnames';
import Alert from '../partials/Alert';

const ChangePassword = ({ history }) => {
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: oldPassword, bind: bindOldPassword, setValue: setOldPassword } = useInput('');
    const { value: newPassword, bind: bindNewPassword, setValue: setNewPassword } = useInput('');
    const { value: passwordConfirmation, bind: bindPasswordConfirmation, setValue: setPasswordConfirmation } = useInput('');

    const onFormSubmit = e => {
        e.preventDefault();

        const fields = {
            old_password: oldPassword,
            new_password: newPassword,
            new_password_confirmation: passwordConfirmation,
        };

        // Send request to API
        validateForm(() => 
            updatePassword.mutate({
                ...fields
            })
        );
    };

    const updatePassword = useMutation(userData => axios.post('/User_accounts/updatePassword', userData), {
        onSuccess: () => {
            setStatus('Success');
            setMessage('Password Updated!');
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

        if (!oldPassword) validationErrors.oldPassword = 'Old Password is required';
        if (!newPassword) validationErrors.newPassword = 'New Password is required';
        if (!passwordConfirmation) validationErrors.passwordConfirmation = 'New Password Confirmation is required';

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    return (
        <div>
            <h1 className="text-gray-700 text-xl font-bold uppercase mb-5">Change Password</h1>

            <form action="" onSubmit={onFormSubmit}>
                <div className="w-full md:w-9/12 lg:w-7/12 flex flex-col text-sm">
                    {message && <Alert type={status.toLocaleLowerCase()} title={status} showIcon={false}>{message}</Alert>}
                    <div className="md:flex md:space-x-5">
                        <div className="w-full flex flex-col space-y-2 mt-3">
                            <label htmlFor="first_name" className="font-semibold text-gray-500">Old Password</label>
                            <input type="password"
                                name="first_name"
                                className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                    'border-red-400 outline-none shadow-none': errors.oldPassword
                                })}
                                {...bindOldPassword}
                                placeholder="********"
                                autoComplete="off"
                                autoCapitalize="off"
                                required
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.oldPassword}</p>
                        </div>
                    </div>
                    <div className="md:flex md:space-x-5">
                        <div className="w-full flex flex-col space-y-2 mt-3">
                            <label htmlFor="first_name" className="font-semibold text-gray-500">New Password</label>
                            <input type="password"
                                name="first_name"
                                className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                    'border-red-400 outline-none shadow-none': errors.newPassword
                                })}
                                {...bindNewPassword}
                                placeholder="********"
                                autoComplete="off"
                                autoCapitalize="off"
                                required
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.newPassword}</p>
                        </div>
                    </div>
                    <div className="md:flex md:space-x-5">
                        <div className="w-full flex flex-col space-y-2 mt-3">
                            <label htmlFor="first_name" className="font-semibold text-gray-500">New Password Confirmation</label>
                            <input type="password"
                                name="first_name"
                                className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                    'border-red-400 outline-none shadow-none': errors.passwordConfirmation
                                })}
                                {...bindPasswordConfirmation}
                                placeholder="********"
                                autoComplete="off"
                                autoCapitalize="off"
                                required
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.passwordConfirmation}</p>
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

export default ChangePassword;