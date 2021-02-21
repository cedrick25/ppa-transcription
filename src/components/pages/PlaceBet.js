import { useState } from 'react';
import { useParams } from "react-router-dom";
import { useMutation } from 'react-query';
import axios from 'axios';
import classnames from 'classnames';

import Alert from '../partials/Alert';

import redPlayerIcon from '../../assets/images/player-red.svg';
import whitePlayerIcon from '../../assets/images/player-white.svg';
import MatchOdds from '../layouts/MatchOdds.js';

const PlaceBet = () => {
    const { eventid, eventinfo, raceid } = useParams();

    const [betTo, setBetTo]         = useState(1);
    const [betAmount, setBetAmount] = useState('');
    const [errors, setErrors]       = useState([]);
    const [message, setMessage]     = useState('');
    
    const setBet = value => setBetAmount(value > 5000 ? 5000 : value);

    const addToBet = value => {
        let amount = betAmount ? parseInt(betAmount) : 0;

        amount += value;

        setBet(amount);
    };
    
    const placeBet = useMutation(bet => axios.post('/api/betting/bet', bet), {
        onSuccess: (response) => {
            setBet('');
            setMessage(response.data.message);
        },
        onError: (error) => {
            const { message } = error.response.data;

            setErrors(Array.isArray(message) ? message : [message]);
        },
    });

    const validateForm = callback => {
        let validationErrors = [];
        
        if (!betAmount) validationErrors.push('Bet Amount must be between 100 and 5000');

        setMessage('');
        setErrors(validationErrors);

        if (!validationErrors.length > 0 && callback !== undefined) {
            callback();
        }
    };

    return (
        <div className="px-3 md:px-0 py-20 md:pt-5">
            <MatchOdds eventid={eventid} raceid={raceid} />

            <div className="text-warm-gray-500 dark:text-gray-100 text-left mt-4 mx-1 font-medium">Select Player</div>
            <div className="m-auto bg-white dark:bg-gray-700 mt-4 rounded-2xl shadow-md">
                <div className="px-5">
                    <div className="border-b-2 py-2 flex items-center">
                        <img src={redPlayerIcon} alt="Match Icon" width="30" height="30" />
                        <label htmlFor="redPlayer" className={classnames('text-warm-gray-500 dark:text-gray-100 ml-2 w-full text-left', {
                            'text-gt-blue-300': betTo === 1
                        })}>Red</label>
                        <input type="radio" 
                            className="ml-auto mr-2 w-5 h-5" 
                            name="player" 
                            id="redPlayer" 
                            onClick={() => setBetTo(1)}
                            defaultChecked={betTo === 1}
                        />
                    </div>
                    <div className="flex items-center py-2">
                        <img src={whitePlayerIcon} alt="Match Icon" width="30" height="30" />
                        <label htmlFor="whitePlayer" className={classnames('text-warm-gray-500 dark:text-gray-100 ml-2 w-full text-left', {
                            'text-gt-blue-300': betTo === 2
                        })}>White</label>
                        <input type="radio" 
                            className="ml-auto mr-2 w-5 h-5" 
                            name="player" 
                            id="whitePlayer" 
                            onClick={() => setBetTo(2)}
                            defaultChecked={betTo === 2}
                        />
                    </div>
                </div>
            </div>

            <div className="text-warm-gray-500 dark:text-gray-100 text-left mt-4 mx-1 font-medium">Bet Type</div>
            <div className="m-auto bg-white dark:bg-gray-700 mt-4 rounded-2xl shadow-md">
                <div className="px-3 py-4 flex items-center">
                    <label htmlFor="gameType" className="text-gt-blue-300 ml-2 w-full text-left">Win</label>
                    <input type="radio" className="ml-auto mr-3 w-5 h-5" id="gameType" defaultChecked/>
                </div>
            </div>

            {(placeBet.isError || errors.length > 0 ) && <Alert type="error" title="Error" className="mt-4">{errors.map(err => <p className="mb-1" key={err}>{err.charAt(0).toUpperCase() + err.slice(1)}</p>)}</Alert>}

            {(placeBet.isSuccess && message && message !== '') && <Alert type="success" className="mt-4">{message}</Alert>}

            <div className="text-warm-gray-500 dark:text-gray-100 text-left mt-4 mx-1 font-medium">Enter Bet Amount</div>
            <div className="my-3 flex flex-col">
                    <div className="mx-3">
                        <div className="md-input-main">
                            <div className="md-input-box">
                                <input type="number"
                                    placeholder="100 - 5000" min="100" max="5000"
                                    className="md-input bg-transparent font-medium text-black dark:text-white"
                                    value={betAmount}
                                    onChange={e => setBet(e.target.value)}
                                    onKeyPress={(event) => {
                                        if (!/[0-9]/.test(event.key)) {
                                            event.preventDefault();
                                        }
                                    }}
                                    id="betAmount"
                                    name="betAmount"
                                />
                                <div className="md-input-underline" />
                            </div>
                        </div>
                        <div className="flex justify-between md:justify-evenly mt-5">
                            <button 
                                className="px-4 py-1 text-white text-sm rounded-full focus:outline-none bg-gt-blue-400 dark:bg-gt-blue-500 hover:bg-gt-blue-500 dark:hover:bg-gt-blue-400" onClick={() => addToBet(100)}
                            >
                                100
                            </button>
                            <button 
                                className="px-4 py-1 text-white text-sm rounded-full focus:outline-none bg-gt-blue-400 dark:bg-gt-blue-500 hover:bg-gt-blue-500 dark:hover:bg-gt-blue-400" onClick={() => addToBet(500)}
                            >
                                500
                            </button>
                            <button 
                                className="px-4 py-1 text-white text-sm rounded-full focus:outline-none bg-gt-blue-400 dark:bg-gt-blue-500 hover:bg-gt-blue-500 dark:hover:bg-gt-blue-400" onClick={() => addToBet(1000)}
                            >
                                1000
                            </button>
                            <button 
                                className="px-4 py-1 text-white text-sm rounded-full focus:outline-none bg-gt-blue-400 dark:bg-gt-blue-500 hover:bg-gt-blue-500 dark:hover:bg-gt-blue-400" onClick={() => addToBet(5000)}
                            >
                                5000
                            </button>
                        </div>
                    </div>
                    <button type="button" 
                        name="place-bet"
                        className="w-10/12 mx-auto py-3 mt-4 font-medium text-white rounded-lg focus:outline-none bg-gt-blue-400 dark:bg-gt-blue-500 hover:bg-gt-blue-500 dark:hover:bg-gt-blue-400"
                        onClick={() => validateForm(() => placeBet.mutate({ eventid, eventinfo, raceid, betAmount: parseInt(betAmount), betTo }))}
                    >
                        Place Bet
                    </button>
                </div>
        </div>
    );
};

export default PlaceBet;