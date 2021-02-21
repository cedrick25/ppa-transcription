import { useInfiniteQuery } from 'react-query';
import dayjs from 'dayjs';
import axios from 'axios';
import numberFormat from '../../utils/numberFormat';
import pesoIcon from '../../assets/images/peso.svg';

const Transactions = () => {
    const pageSize = 10;

    const fetchTransactions = ({ pageParam = 1 }) => axios.get(`/api/wallet/transactions?pageSize=${pageSize}&pageNo=${pageParam}`);

    const {
        data: response,
        error,
        fetchNextPage,
        hasNextPage,
        isFetching,
        isFetchingNextPage,
        status,
    } = useInfiniteQuery('transactions', fetchTransactions, {
        getNextPageParam: (lastPage) => {
            let { page, totalPages } = lastPage.data;
            const nextPage = page += 1;

            return ((nextPage <= totalPages) ? nextPage : null)
        },
    });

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
                                                    group.data?.content?.map(transaction =>
                                                        <div className="flex border-0 border-t py-4" key={transaction.transactionId}>
                                                            <div className="flex flex-col pr-4">
                                                                <div className="px-2 py-1 bg-warm-gray-200 rounded-full m-auto">
                                                                    <img src={pesoIcon} alt="Peso Icon" height="18" width="14" />
                                                                </div>
                                                            </div>
                                                            <div className="flex flex-col w-full">
                                                                <div className="text-xs text-gt-blue-400">{transaction.transactionId}</div>
                                                                <div className="flex">
                                                                    <div className="leading-4 py-3 text-warm-gray-700 dark:text-white">
                                                                        <p>{transaction.transactionType}</p>
                                                                        <p>{transaction.account}</p>
                                                                    </div>
                                                                    <div className="ml-auto flex items-center">
                                                                        <div className="text-gt-blue-400 font-medium">₱ {numberFormat(transaction.amount, 2)}</div>
                                                                    </div>
                                                                </div>
                                                                <div className="flex text-xs text-gt-blue-400">
                                                                    <span>{dayjs(transaction.transactionDate).format('MM.DD.YYYY')}</span>
                                                                    <span className="ml-auto">{dayjs(transaction.transactionDate).format('h:mma')}</span>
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

export default Transactions;