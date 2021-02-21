import { useState } from 'react';
import { useMutation } from 'react-query';
import axios from 'axios';
import classnames from 'classnames';

import Alert from '../partials/Alert';
import userIcon from '../../assets/images/username-large.svg';
import pesoIcon from '../../assets/images/peso-large.svg';

const CashOut = () => {
    const [method, setMethod]     = useState('agent');
    const [username, setUsername] = useState();
    const [amount, setAmount]     = useState();
    const [message, setMessage]   = useState();
    const [errors, setErrors]     = useState([]);

    const agentCashIn = useMutation(data => axios.post('/api/payment/agentcashout', data), {
        onSuccess: (response) => {
            setUsername('');
            setAmount('');

            setMessage(response.data.message);
        },
        onError: (error) => {
            const { message } = error.response.data;

            setErrors(Array.isArray(message) ? message : [message]);
        },
    });

    const dragonCashIn = useMutation(data => axios.post('/api/payment/b2pcashout', data), {
        onSuccess: (response) => {
            setUsername('');
            setAmount('');

            setMessage(response.data.message);
        },
        onError: (error) => {
            const { message } = error.response.data;

            setErrors(Array.isArray(message) ? message : [message]);
        },
    });

    const onFormSubmit = e => {
        e.preventDefault();

        setMessage('');
        setErrors('');

        // Send request to API
        validateForm(() => method === 'agent'
            ? agentCashIn.mutate({ agentusername: username, amount: parseInt(amount) })
            : dragonCashIn.mutate({ payout_channel: 'dragonpay', amount: parseInt(amount) })
        );
    };

    const onChange = (e, callback) => {
        // Do not accept spaces
        if (e.currentTarget.value.includes(' '))
            e.currentTarget.value = e.currentTarget.value.replace(/\s/g, '');

        callback(e.target.value);
    };

    const validateForm = callback => {
        let validationErrors = [];

        if (method === 'agent' && !username) validationErrors.push('Agent Name is required');
        if (!amount) validationErrors.push('Amount is required');

        setErrors(validationErrors);

        if (!validationErrors.length > 0 && callback !== undefined) {
            callback();
        }
    };

    return (
        <div className="px-3 py-20 md:px-0 md:pt-0">
            <div className="my-auto px-5 py-3 lg:px-16 w-full">
                {(errors.length > 0) && <Alert type="error" title="Error" className="mb-5">{errors.map(err => <p className="mb-1" key={err}>{err.charAt(0).toUpperCase() + err.slice(1)}</p>)}</Alert>}

                {(message && message !== '') && <Alert type="success" className="mb-5">{message}</Alert>}

                <form onSubmit={onFormSubmit}>
                    <div className="w-full flex">
                        <div className="bg-white dark:bg-warm-gray-600 text-gray-500 dark:text-white leading-none border-2 border-gray-200 dark:border-gray-700 shadow-sm rounded-full inline-flex p-1 mx-auto">
                            <button type="button"
                                onClick={() => setMethod('agent')}
                                className={classnames('inline-flex items-center transition-colors duration-100 ease-in focus:outline-none  rounded-full px-5 py-2', {
                                    'bg-gt-blue-400 text-white': method === 'agent'
                                })}
                            >Agent</button>
                            <button type="button"
                                onClick={() => setMethod('dragonpay')}
                                className={classnames('inline-flex items-center transition-colors duration-100 ease-in focus:outline-none  rounded-full px-5 py-2', {
                                    'bg-gt-blue-400 text-white': method === 'dragonpay'
                                })}
                            >Dragonpay</button>
                        </div>
                    </div>

                    <div className={classnames('mt-5', { 'hidden': method !== 'agent' })}>
                        <label htmlFor="username" className="text-warm-gray-500 dark:text-gray-100 text-left mt-4 font-medium">Agent Name:</label>
                        <div className="relative">
                            <div className="absolute flex border-2 border-transparent left-0 top-0 h-full w-16">
                                <img src={userIcon} alt="Username Icon" width="18" height="15" />
                            </div>

                            <input type="text"
                                className="text-sm sm:text-base text-black dark:text-white bg-transparent relative w-full border-0 border-b-2 border-warm-gray-400 placeholder-gray-400 focus:border-gt-blue-300 focus:outline-none py-3 pr-3 pl-8"
                                id="username"
                                name="username"
                                placeholder="@username"
                                autoComplete="off"
                                autoCapitalize="off"
                                value={username}
                                onChange={e => onChange(e, setUsername)}
                            />
                        </div>
                    </div>

                    <div className="mt-5">
                        <label htmlFor="amount" className="text-warm-gray-500 dark:text-gray-100 text-left font-medium">Enter Amount:</label>
                        <div className="relative">
                            <div className="absolute flex border-2 border-transparent left-0 top-0 h-full w-16">
                                <img src={pesoIcon} alt="Amount Icon" width="15" height="15" />
                            </div>

                            <input type="number"
                                className="text-sm sm:text-base text-black dark:text-white bg-transparent relative w-full border-0 border-b-2 border-warm-gray-400 placeholder-gray-400 focus:border-gt-blue-300 focus:outline-none py-3 pr-3 pl-8"
                                id="amount"
                                name="amount"
                                placeholder="100"
                                autoComplete="off"
                                value={amount}
                                onChange={e => onChange(e, setAmount)}
                                onKeyPress={(event) => {
                                    if (!/[0-9]/.test(event.key)) {
                                        event.preventDefault();
                                    }
                                }}
                            />
                        </div>
                    </div>

                    <button type="submit" className="w-full py-3 mt-6 font-medium text-white bg-gt-blue-400 rounded-full focus:outline-none hover:bg-gt-blue-500">
                        {!agentCashIn.isLoading && !dragonCashIn.isLoading ? 'Cash-out' : 'Loading...'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CashOut;