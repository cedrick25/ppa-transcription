import { useInfiniteQuery } from 'react-query';
import dayjs from 'dayjs';
import axios from 'axios';
import classnames from 'classnames';
import numberFormat from '../../utils/numberFormat';
import betIcon from '../../assets/images/bet.svg';

const BetHistory = () => {
    const pageSize = 10;

    const fetchBetHistory = ({ pageParam = 1 }) => axios.get(`/api/betting/history?pageSize=${pageSize}&pageNo=${pageParam}`);

    const {
        data: response,
        error,
        fetchNextPage,
        hasNextPage,
        isFetching,
        isFetchingNextPage,
        status,
    } = useInfiniteQuery('betHistory', fetchBetHistory, {
        getNextPageParam: (lastPage, pages) => {
            let { page, totalPages } = lastPage.data;
            const nextPage = page += 1;

            // console.log(lastPage)
            // console.log(pages)

            return ((nextPage <= totalPages) ? nextPage : null)
        },
    });

    // console.log(response)

    return (
        <div className="px-3 md:px-0 py-20 md:pt-5">
            <div className="m-auto bg-white dark:bg-gray-700 rounded-xl shadow-md px-5 py-3">
                {
                    status === 'loading'
                        ? <p className="text-center text-black dark:text-white">Loading...</p>
                        : status === 'error'
                            ? <p className="text-center text-red-600">Error: {error.message}</p>
                            : (
                                <>
                                    {
                                        response.pages.map((group, i) => (
                                            <div key={i}>
                                                {
                                                    group.data?.content?.map(bet =>
                                                        <div className="flex border-0 border-t py-4" key={bet.betDate}>
                                                            <div className="flex flex-col pr-4">
                                                                <div className="p-2 bg-warm-gray-200 rounded-full m-auto">
                                                                    <img src={betIcon} alt="Bet Icon" height="20" width="20" />
                                                                </div>
                                                            </div>
                                                            <div className="flex flex-col w-full">
                                                                <div className={classnames('flex text-xs', {
                                                                    'text-green-500': bet.netAmount > bet.betAmount,
                                                                    'text-red-500': bet.netAmount < bet.betAmount,
                                                                    'text-gray-500 dark:text-gray-100': bet.netAmount === bet.betAmount,
                                                                })}>
                                                                    <span>Ticket: {bet.ticket}</span>
                                                                    <div className="ml-auto capitalize">
                                                                        <span>Status: <span className="capitalize">{bet.status.toLowerCase()}</span> | </span>
                                                                        <span>Pool: <span className="capitalize">{bet.pool.toLowerCase()}</span></span>
                                                                    </div>
                                                                </div>
                                                                <div className="flex">
                                                                    <div className="leading-4 py-3 text-warm-gray-700 dark:text-white">
                                                                        <p>{bet.eventID} - Match {bet.raceid}</p>
                                                                        <p>Bet Amount:  <span className={classnames({
                                                                            'text-green-500': bet.netAmount > bet.betAmount,
                                                                            'text-red-500': bet.netAmount < bet.betAmount,
                                                                            'text-gray-500 dark:text-gray-100': bet.netAmount === bet.betAmount,
                                                                        })}>₱ {numberFormat(bet.betAmount, 2)}</span></p>
                                                                        <p>Net Amount:  <span className={classnames({
                                                                            'text-green-500': bet.netAmount > bet.betAmount,
                                                                            'text-red-500': bet.netAmount < bet.betAmount,
                                                                            'text-gray-500 dark:text-gray-100': bet.netAmount === bet.betAmount,
                                                                        })}>₱ {numberFormat(bet.netAmount, 2)}</span></p>
                                                                        <p><span className="capitalize">{bet.betTo.toLowerCase()}</span> - {bet.eventInfo}</p>
                                                                    </div>
                                                                    <div className="ml-auto flex items-center">
                                                                        <div className={classnames('text-white px-4 py-1 rounded-full capitalize', {
                                                                            'bg-green-500': bet.netAmount > bet.betAmount,
                                                                            'bg-red-500': bet.netAmount < bet.betAmount,
                                                                            'bg-gray-500 dark:text-gray-100': bet.netAmount === bet.betAmount,
                                                                        })}>{
                                                                            bet.netAmount > bet.betAmount
                                                                                ? 'Win'
                                                                                :  bet.netAmount < bet.betAmount
                                                                                    ? 'Lose'
                                                                                    : 'Draw'
                                                                        }</div>
                                                                    </div>
                                                                </div>
                                                                <div className={classnames('flex text-xs', {
                                                                    'text-green-500': bet.netAmount > bet.betAmount,
                                                                    'text-red-500': bet.netAmount < bet.betAmount,
                                                                    'text-gray-500 dark:text-gray-100': bet.netAmount === bet.betAmount,
                                                                })}>
                                                                    <span>{dayjs(bet.betDate).format('MM.DD.YYYY')}</span>
                                                                    <span className="ml-auto">{dayjs(bet.betDate).format('h:mma')}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )
                                                }
                                            </div>
                                        ))
                                    }

                                    <div>
                                        <button
                                            onClick={() => fetchNextPage()}
                                            disabled={!hasNextPage || isFetchingNextPage}
                                            className="w-full text-center text-black dark:text-white focus:outline-none focus:text-blue-500"
                                        >
                                            {isFetchingNextPage
                                                ? 'Loading more...'
                                                : hasNextPage
                                                    ? 'Load More'
                                                    : 'Nothing more to load'}
                                        </button>
                                    </div>
                                    <div className="text-center text-black dark:text-white">{isFetching && !isFetchingNextPage ? 'Fetching...' : null}</div>
                                </>
                            )
                }
            </div>
        </div>
    );
};

export default BetHistory;