import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useInput } from '../../hooks/input-hook';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import classnames from 'classnames';
import Alert from '../partials/Alert';
import Select from 'react-select';
import makeAnimated from 'react-select/animated';

const UserForm = ({ history }) => {
    const { user_id } = useParams();
    const operation = !user_id ? 'Create' : 'Update';
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const animatedComponents = makeAnimated();

    const [isChangingPassword, setIsChangingPassword] = useState(false);

    const { value: firstName, bind: bindFirstName, setValue: setFirstName, reset: resetFirstName } = useInput('');
    const { value: middleName, bind: bindMiddleName, setValue: setMiddleName, reset: resetMiddleName } = useInput('');
    const { value: lastName, bind: bindLastName, setValue: setLastName, reset: resetLastName } = useInput('');
    const { value: userType, setValue: setUserType } = useInput('');
    const { value: office, setValue: setOffice, reset: resetOffice } = useInput('');
    const { value: position, setValue: setPosition, reset: resetPosition } = useInput('');
    const { value: emailAddress, bind: bindEmailAddress, setValue: setEmailAddress, reset: resetEmailAddress } = useInput('');
    const { value: contactNumber, bind: bindContactNumber, setValue: setContactNumber, reset: resetContactNumber } = useInput('');
    const { value: password, bind: bindPassword, reset: resetPassword } = useInput('');
    const { value: passwordConfirmation, bind: bindPasswordConfirmation, reset: resetPasswordConfirmation } = useInput('');

    const userTypes = useQuery('user_types', () => axios.get('/User_types/get'));
    const offices = useQuery('offices', () => axios.get('/Field_office/get'));
    const positions = useQuery('positions', () => axios.get('/Position/get'));

    useQuery('user', () => axios.get(`/User_accounts/get/user_account_id/${user_id}`), {
        enabled: typeof user_id !== 'undefined',
        retry: false,
        onSuccess: response => {
            const {
                email_address: emailAddress,
                user_type_id: userType,
                first_name: firstName,
                middle_name: middleName,
                last_name: lastName,
                contact_number: contactNumber,
                field_office_id: office,
                position_id: position,
            } = response.data.payload;

            setEmailAddress(emailAddress);
            setFirstName(firstName);
            setMiddleName(middleName);
            setLastName(lastName);
            setContactNumber(contactNumber);
            setUserType(userTypes.data?.data?.payload
                ?.map(obj => ({ value: obj.user_type_id, label: obj.user_type_description }))
                .find(obj => obj.value === userType)
            );
            setOffice(offices.data?.data?.payload
                ?.map(obj => ({ value: obj.office_id, label: obj.office_name }))
                .find(obj => obj.value === office)
            );
            setPosition(positions.data?.data?.payload
                ?.map(obj => ({ value: obj.position_id, label: obj.position_name }))
                .find(obj => obj.value === position)
            );
        },
        onError: () => history.replace('/users'),
    });

    const onFormSubmit = e => {
        e.preventDefault();

        const fields = {
            email_address: emailAddress,
            user_type_id: userType.value,
            first_name: firstName,
            middle_name: middleName,
            last_name: lastName,
            contact_number: contactNumber,
            field_office_id: office && office.value,
            position_id: position && position.value,
            password,
            password_confirmation: passwordConfirmation,
        };

        if (operation === 'Update' && !isChangingPassword) {
            delete fields.password;
            delete fields.password_confirmation;
        }

        // Send request to API
        validateForm(() => !user_id
            ? insertUser.mutate({...fields})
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
            resetOffice();
            resetPosition();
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
        if ((isChangingPassword || !user_id) && !password) validationErrors.password = 'Password is required';
        if ((isChangingPassword || !user_id) && !passwordConfirmation) validationErrors.passwordConfirmation = 'Password Confirmation is required';
        if (!office) validationErrors.office = 'Office is required';
        if (!position) validationErrors.position = 'Position is required';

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
                            <Select
                                isClearable={true}
                                components={animatedComponents}
                                options={userTypes.data?.data?.payload?.map(ut => ({ value: ut.user_type_id, label: ut.user_type_description }))}
                                className="rounded-md shadow"
                                isRequired={true}
                                isDisabled={userTypes.isLoading}
                                value={userType}
                                onChange={setUserType}
                                styles={{
                                    control: (styles, state) => ({
                                        ...styles,
                                        borderWidth: '2px',
                                        borderStyle: 'solid',
                                        borderColor: state.isFocused ? '#38BDF8' : (errors.userType ? '#F87171' : 'white'),
                                        borderRadius: '0.375rem',
                                        boxShadow: 'none',
                                        padding: '0 0.125rem',
                                        ':hover': {
                                            borderColor: state.isFocused ? '#38BDF8' : (errors.userType ? '#F87171' : 'white'),
                                        },
                                    }),
                                }}
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.userType}</p>
                        </div>
                    </div>
                    <div className="md:flex md:space-x-5">
                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label htmlFor="office" className="font-semibold text-gray-500">Office</label>
                            <Select
                                isClearable={true}
                                components={animatedComponents}
                                options={offices.data?.data?.payload?.map(o => ({ value: o.office_id, label: o.office_name }))}
                                className="rounded-md shadow"
                                isRequired={true}
                                isDisabled={offices.isLoading}
                                value={office}
                                onChange={setOffice}
                                styles={{
                                    control: (styles, state) => ({
                                        ...styles,
                                        borderWidth: '2px',
                                        borderStyle: 'solid',
                                        borderColor: state.isFocused ? '#38BDF8' : (errors.office ? '#F87171' : 'white'),
                                        borderRadius: '0.375rem',
                                        boxShadow: 'none',
                                        padding: '0 0.125rem',
                                        ':hover': {
                                            borderColor: state.isFocused ? '#38BDF8' : (errors.office ? '#F87171' : 'white'),
                                        },
                                    }),
                                }}
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.office}</p>
                        </div>
                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label htmlFor="position" className="font-semibold text-gray-500">Position</label>
                            <Select
                                isClearable={true}
                                components={animatedComponents}
                                options={positions.data?.data?.payload?.map(p => ({ value: p.position_id, label: p.position_name }))}
                                className="rounded-md shadow"
                                isRequired={true}
                                isDisabled={positions.isLoading}
                                value={position}
                                onChange={setPosition}
                                styles={{
                                    control: (styles, state) => ({
                                        ...styles,
                                        borderWidth: '2px',
                                        borderStyle: 'solid',
                                        borderColor: state.isFocused ? '#38BDF8' : (errors.position ? '#F87171' : 'white'),
                                        borderRadius: '0.375rem',
                                        boxShadow: 'none',
                                        padding: '0 0.125rem',
                                        ':hover': {
                                            borderColor: state.isFocused ? '#38BDF8' : (errors.position ? '#F87171' : 'white'),
                                        },
                                    }),
                                }}
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.position}</p>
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

                    <div className="md:flex md:space-x-5">
                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label htmlFor="password" className="font-semibold text-gray-500">Password</label>
                            <input type="password"
                                name="password"
                                className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2 shadow focus:outline-none focus:border-light-blue-400 focus:shadow-none disabled:bg-gray-200 disabled:cursor-not-allowed', {
                                    'border-red-400 outline-none shadow-none': errors.password,
                                    'border-gray-200 cursor-not-allowed': operation === 'Update' && !isChangingPassword,
                                })}
                                {...bindPassword}
                                placeholder="***************"
                                autoComplete="off"
                                autoCapitalize="off"
                                required
                                disabled={operation ==='Update' && !isChangingPassword}
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.password}</p>
                        </div>
                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label htmlFor="password_confirmation" className="font-semibold text-gray-500">Re-type Password</label>
                            <input type="password"
                                name="password_confirmation"
                                className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2 shadow focus:outline-none focus:border-light-blue-400 focus:shadow-none disabled:bg-gray-200 disabled:cursor-not-allowed', {
                                    'border-red-400 outline-none shadow-none': errors.passwordConfirmation,
                                    'border-gray-200 cursor-not-allowed': operation ==='Update' && !isChangingPassword,
                                })}
                                {...bindPasswordConfirmation}
                                placeholder="***************"
                                autoComplete="off"
                                autoCapitalize="off"
                                required
                                disabled={operation ==='Update' && !isChangingPassword}
                            />
                            <p className="text-red-500 text-xs font-semibold">{errors.passwordConfirmation}</p>

                        </div>
                    </div>

                    {
                        operation === 'Update' && (
                            !isChangingPassword
                                ? <button type="button" onClick={() => setIsChangingPassword(true)} className="text-blue-500 hover:text-blue-400 text-xs font-semibold text-right focus:outline-none">Change Password</button>
                                : <button type="button" onClick={() => setIsChangingPassword(false)} className="text-red-500 hover:text-red-400 text-xs font-semibold text-right focus:outline-none">Cancel</button>
                        )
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