import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useInput } from '../../hooks/input-hook';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import classnames from 'classnames';
import Alert from '../partials/Alert';

const PositionForm = ({ history }) => {
    const { position_id } = useParams();
    const operation = !position_id ? 'Create' : 'Update';
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: name, bind: bindName, setValue: setName, reset: resetName } = useInput('');

    useQuery('position', () => axios.get(`/Position/get/position_id/${position_id}`), {
        enabled: typeof position_id !== 'undefined',
        retry: false,
        onSuccess: response => {
            const { position_name: name } = response.data.payload;

            setName(name);
        },
        onError: () => history.replace('/positions'),
    });

    const onFormSubmit = e => {
        e.preventDefault();

        const fields = {
            position_name: name
        };

        // Send request to API
        validateForm(() => !position_id
            ? insertPosition.mutate({
                ...fields
            })
            : updatePosition.mutate({
                position_id,
                ...fields
            })
        );
    };

    const insertPosition = useMutation(userData => axios.post('/Position/create', userData), {
        onSuccess: () => {
            setStatus('Success');
            setMessage('Position Created!');
            resetName();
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

    const updatePosition = useMutation(userData => axios.post('/Position/update', userData), {
        onSuccess: () => {
            setStatus('Success');
            setMessage('Position Updated!');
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

        if (!name) validationErrors.name = 'Name is required';

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    return (
        <div>
            <h1 className="text-gray-700 text-xl font-bold uppercase mb-5">{operation + ' Position'}</h1>

            <form action="" onSubmit={onFormSubmit}>
                <div className="w-full md:w-9/12 lg:w-7/12 flex flex-col text-sm">
                    {message && <Alert type={status.toLocaleLowerCase()} title={status} showIcon={false}>{message}</Alert>}
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="name" className="font-semibold text-gray-500">Name</label>
                        <input type="text"
                            name="name"
                            className={classnames('text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2  shadow focus:outline-none focus:border-light-blue-400  focus:shadow-none', {
                                'border-red-400 outline-none shadow-none': errors.name
                            })}
                            {...bindName}
                            placeholder="PPA Officer"
                            autoComplete="off"
                            autoCapitalize="off"
                            required
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.name}</p>
                    </div>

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

export default PositionForm;