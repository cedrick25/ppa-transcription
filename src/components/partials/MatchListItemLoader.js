const EventItemLoader = () =>
    <div className="bg-white dark:bg-gray-700 py-3 px-5 mt-3 flex flex-row justify-between text-sm items-center shadow-md rounded-full">
        <div className="skeleton-box dark:skeleton-box-dark h-8 w-8 mr-3 rounded-full"></div>
        <div className="skeleton-box dark:skeleton-box-dark h-6 w-16 mr-2"></div>
        <div className="skeleton-box dark:skeleton-box-dark h-6 w-16 mr-2"></div>
        <div className="skeleton-box dark:skeleton-box-dark h-7 w-20 rounded-full"></div>
    </div>

export default EventItemLoader;