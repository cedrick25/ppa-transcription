import { useQuery } from 'react-query';
import axios from 'axios';

import numberFormat from '../../utils/numberFormat';

import redPlayerIcon from '../../assets/images/player-red.svg';
import whitePlayerIcon from '../../assets/images/player-white.svg';

const MatchOdds = ({ eventid, raceid }) => {

    const { isLoading, isError, data: response } = useQuery('odds', () => axios.get(`/api/betting/odds?eventid=${eventid}&raceid=${raceid}`));

    return (
        <div className="m-auto bg-white dark:bg-gray-700 rounded-2xl shadow-md px-5 py-3">
            {
                isLoading
                    ? <p className="my-4 text-black dark:text-white">Fetching odds...</p>
                    : isError
                        ? <p className="my-4 text-black dark:text-white">Something went wrong.</p>
                        : response?.data
                            ? <table className="w-full text-left">
                                <thead className="border-b-2">
                                    <tr className="text-gt-blue-300">
                                        <th className="font-medium pb-2">Player</th>
                                        <th className="font-medium pb-2">Wager Amount</th>
                                        <th className="font-medium pb-2">Net Payout</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="pt-2 flex items-center">
                                            <img src={redPlayerIcon} alt="Match Icon" width="30" height="30" />
                                            <span className="text-warm-gray-500 dark:text-gray-100 ml-2">Red</span>
                                        </td>
                                        <td className="text-warm-gray-500 dark:text-gray-100 pt-2">₱ {numberFormat((response.data?.redTotal || 0), 2)}</td>
                                        <td className="text-gt-blue-300 pt-2">₱ {numberFormat((response.data?.redNet || 0), 2)}</td>
                                    </tr>
                                    <tr>
                                        <td className="pt-2 flex items-center">
                                            <img src={whitePlayerIcon} alt="Match Icon" width="30" height="30" />
                                            <span className="text-warm-gray-500 dark:text-gray-100 ml-2">White</span>
                                        </td>
                                        <td className="text-warm-gray-500 dark:text-gray-100 pt-2">₱ {numberFormat((response.data?.whiteTotal || 0), 2)}</td>
                                        <td className="text-gt-blue-300 pt-2">₱ {numberFormat((response.data?.whiteNet || 0), 2)}</td>
                                    </tr>
                                </tbody>
                            </table>
                            : <p className="my-4 text-black dark:text-white">No odds available</p>

            }
        </div>
    );
};

export default MatchOdds;