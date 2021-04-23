const Dropdown = ({ title, name = 'user@example.com', onLogOut }) =>
    <div className="relative inline-block text-left dropdown">
        <button className="inline-flex justify-center w-full text-sm font-medium leading-5 p-1 text-gray-700 transition duration-150 ease-in-out bg-gray-50 border border-gray-300 rounded-full hover:text-gray-500 focus:outline-none focus:border-blue-300 focus:shadow-outline-blue active:bg-gray-50 active:text-gray-800"
            type="button" aria-haspopup="true" aria-expanded="true">
            {
                title
                || <>
                    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                </>
            }

        </button>
        <div className="opacity-0 invisible dropdown-menu transition-all duration-300 transform origin-top-right -translate-y-2 scale-95">
            <div className="absolute right-0 w-56 mt-2 origin-top-right bg-white border border-gray-200 divide-y divide-gray-100 rounded-md shadow-sm outline-none" aria-labelledby="headlessui-menu-button-1" id="headlessui-menu-items-117" role="menu">
                <div className="px-4 py-3">
                    <p className="text-sm leading-5">Signed in as</p>
                    <p className="text-sm font-medium leading-5 text-gray-900 truncate">{name}</p>
                </div>
                <div className="py-1">
                    {/* <span className="text-gray-700 flex justify-between w-full px-4 py-2 text-sm leading-5 text-left cursor-pointer" role="menuitem" >Account settings</span> */}
                    <span role="menuitem" tabIndex="-1" className="flex justify-between w-full px-4 py-2 text-sm leading-5 text-left text-gray-700 cursor-not-allowed opacity-50" aria-disabled="true">Account settings</span>
                </div>
                <div className="py-1">
                    <span className="text-gray-700 flex justify-between w-full px-4 py-2 text-sm leading-5 text-left cursor-pointer hover:bg-cool-gray-100" role="menuitem" onClick={onLogOut}>Sign out</span>
                </div>
            </div>
        </div>
    </div>

export default Dropdown;