import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import axios from 'axios';
import classnames from 'classnames';

import openMatchIcon from '../../assets/images/match-open.svg';
import closedMatchIcon from '../../assets/images/match-closed.svg';

import MatchListItemLoader from '../partials/MatchListItemLoader';

const EventList = () => {

    const [eventName, setEventName] = useState('');
    const [eventId, setEventId] = useState(null);

    const events = useQuery('events', () => axios.get('/api/betting/events'), {
        onSuccess: (response) => {
            setEventId(response.data.events[0].EventID);
            setEventName(response.data.events[0].EventName);
        },
    });

    const matches = useQuery('matches', () => axios.get('/api/betting/fights?eventid=' + eventId), {
        // The query will not execute until the userId exists
        enabled: !events.isLoading
    });

    const onChange = e => {
        setEventId(e.target.value);
        setEventName(e.target.options[e.target.selectedIndex].text)
        matches.refetch();
    };

    return (
        <div className="mx-auto mt-4 flex flex-col p-2 mb-20 min-h-96">
            <label htmlFor="event" className="align-self-start font-medium text-warm-gray-500 dark:text-gray-100 text-left px-2">Available Events</label>

            {
                events.isLoading
                    ? <p className="my-4 text-black dark:text-white">Fetching events...</p>
                    : events.isError
                        ? <p className="my-4 text-black dark:text-white">Something went wrong.</p>
                        : events.data?.data?.events?.length > 0
                            ? <select name="event" className="bg-gt-blue-400 dark:bg-gt-blue-500 w-full my-2 p-3 font-medium text-white rounded-full focus:outline-none" onChange={onChange}>
                                {
                                    events.data.data.events.map(event => <option value={event.EventID} key={event.EventID}>{event.EventName}</option>)
                                }
                            </select>
                            : <p className="my-4 text-black dark:text-white">No events available</p>
            }

            {
                matches.isLoading
                    ? [...Array(10).keys()].map(k => <MatchListItemLoader key={k}/>)
                    : matches.isError
                        ? <p className="my-4 text-black dark:text-white">Something went wrong.</p>
                        : matches.data?.data?.fights?.length > 0
                            ? matches.data.data.fights.map(match =>
                                <div key={match.RaceID} className="bg-white dark:bg-gray-700 py-3 px-5 mt-3 flex flex-row justify-between text-sm items-center shadow-md rounded-full">
                                    <img src={match.Status === 'Open' ? openMatchIcon : closedMatchIcon} alt="Match Icon" width="30" height="30" className="h-8 w-8" />
                                    <span className="text-warm-gray-500 dark:text-gray-100">Match {match.RaceID}</span>
                                    <span className={classnames('font-medium', {
                                        'text-gt-blue-300': match.Status === 'Open',
                                        'text-red-500': match.Status === 'Closed',
                                    })}>{match.Status}</span>
                                    <Link to={
                                        match.Status === 'Open'
                                            ? `/bet/${eventId}/${eventName}/${match.RaceID}`
                                            : '#closed'
                                    }
                                        className={classnames({
                                            'bg-gt-blue-400 hover:bg-gt-blue-500': match.Status === 'Open',
                                            'bg-gt-blue-200 active:bg-gt-blue-200': match.Status === 'Closed',
                                        }, 'px-3 py-1 text-white dark:text-gray-800 text-sm  rounded-full focus:outline-none ')}
                                        disabled
                                    >Place Bet</Link>
                                </div>
                            )
                            : <p className="my-4 text-black dark:text-white">No matches available</p>
            }
        </div>
    );
};

export default EventList;