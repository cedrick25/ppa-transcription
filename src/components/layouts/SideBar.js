import { useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { logOutUser } from '../../actions/AuthActions';

const SideBar = ({ title = 'Title' }) => {
    const [, dispatch] = useContext(AuthContext);
    
    return (
        <aside className="z-30 flex-shrink-0 hidden w-64 overflow-y-auto bg-white lg:block">
            <div className="flex-shrink-0 px-4 py-5 flex flex-row items-center justify-between">
                <a href="#s" className="text-lg font-semibold tracking-widest text-black uppercase rounded-lg dark-mode:text-white focus:outline-none focus:shadow-outline">{title}</a>
                <button className="rounded-lg md:hidden focus:outline-none focus:shadow-outline">
                    <svg fill="currentColor" viewBox="0 0 20 20" className="w-6 h-6">
                        <path x-show="!open" fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM9 15a1 1 0 011-1h6a1 1 0 110 2h-6a1 1 0 01-1-1z" clipRule="evenodd"></path>
                        <path x-show="open" fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path>
                    </svg>
                </button>
            </div>

            <nav className="flex-grow md:block md:overflow-y-auto">
                <a className="block px-6 py-3 text-sm font-semibold text-gray-500 bg-white hover:text-black focus:text-black focus:outline-none border-l-8 border-blue-500" href="#a">Dashboard</a>
                <a className="block px-6 py-3 text-sm font-semibold text-gray-500 bg-white hover:text-black focus:text-black focus:outline-none border-l-8 border-white" href="#a">Records</a>
                <a className="block px-6 py-3 text-sm font-semibold text-gray-500 bg-white hover:text-black focus:text-black focus:outline-none border-l-8 border-white" href="#a">Users</a>
                <a className="block px-6 py-3 text-sm font-semibold text-gray-500 bg-white hover:text-black focus:text-black focus:outline-none border-l-8 border-white" href="#a">Logs</a>
                <a className="block px-6 py-3 text-sm font-semibold text-gray-500 bg-white hover:text-black focus:text-black focus:outline-none border-l-8 border-white" href="#a" onClick={() => logOutUser(dispatch)}>Log out</a>
            </nav>
        </aside>
    );
};
export default SideBar;