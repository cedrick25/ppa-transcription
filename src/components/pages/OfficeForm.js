import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useInput } from '../../hooks/input-hook';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import classnames from 'classnames';
import Alert from '../partials/Alert';
import Select from 'react-select';
import makeAnimated from 'react-select/animated';

const OfficeForm = ({ history }) => {
    const { office_id } = useParams();
    const operation = !office_id ? 'Create' : 'Update';
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: name, bind: bindName, setValue: setName, reset: resetName } = useInput('');
    const { value: region, setValue: setRegion, reset: resetRegion } = useInput('');

    const animatedComponents = makeAnimated();
    const regions = useQuery('regions', () => axios.get('/System_codes/get'));

    useQuery('office', () => axios.get(`/Field_office/get/office_id/${office_id}`), {
        enabled: typeof office_id !== 'undefined',
        retry: false,
        onSuccess: response => {
            const { office_name: name, region_id } = response.data.payload;

            setName(name);
            setRegion(regions.data?.data?.payload
                ?.map(obj => ({ value: obj.region_id, label: obj.region_name}))
                .find(obj => obj.value === region_id)
            );
        },
        onError: () => history.replace('/offices'),
    });

    const onFormSubmit = e => {
        e.preventDefault();

        const fields = {
            NAME: name,
            REGION: region && region.value,
        };

        // Send request to API
        validateForm(() => !office_id
            ? insertOffice.mutate({
                ...fields
            })
            : updateOffice.mutate({
                ID: office_id,
                ...fields
            })
        );
    };

    const insertOffice = useMutation(userData => axios.post('/Field_office/create', userData), {
        onSuccess: () => {
            setStatus('Success');
            setMessage('Office Created!');
            resetName();
            resetRegion();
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

    const updateOffice = useMutation(userData => axios.post('/Field_office/update', userData), {
        onSuccess: () => {
            setStatus('Success');
            setMessage('Office Updated!');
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
        if (!region) validationErrors.region = 'Region is required';

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    return (
        <div>
            <h1 className="text-gray-700 text-xl font-bold uppercase mb-5">{operation + ' Office'}</h1>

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
                            placeholder="Head Office"
                            autoComplete="off"
                            autoCapitalize="off"
                            required
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.name}</p>
                    </div>
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="name" className="font-semibold text-gray-500">Region</label>
                        <Select
                            isClearable={true}
                            components={animatedComponents}
                            options={regions.data?.data?.payload?.map(region => ({ value: region.region_id, label: region.region_name }))}
                            className="rounded-md shadow"
                            isRequired={true}
                            isDisabled={regions.isLoading}
                            value={region}
                            onChange={setRegion}
                            styles={{
                                control: (styles, state) => ({
                                    ...styles,
                                    borderWidth: '2px',
                                    borderStyle: 'solid',
                                    borderColor: state.isFocused ? '#38BDF8' : (errors.region ? '#F87171' : 'white'),
                                    borderRadius: '0.375rem',
                                    boxShadow: 'none',
                                    padding: '0 0.125rem',
                                    ':hover': {
                                        borderColor: state.isFocused ? '#38BDF8' : (errors.region ? '#F87171' : 'white'),
                                    },
                                }),
                            }}
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.region}</p>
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

export default OfficeForm;