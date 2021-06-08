import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';

const Navigation = () => {
    const [auth, ] = useContext(AuthContext);
    const navItems = [
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>,
            link: '/meetings',
            title: 'Meetings',
        },
        // {
        //     icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        //     </svg>,
        //     link: '/records',
        //     title: 'Records',
        // },
    ];

    if (auth?.user?.user_type === '1') {
        navItems.push(
            {
                icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>,
                link: '/users',
                title: 'Users',
            },
            {
                icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>,
                link: '/logs',
                title: 'Logs',
            }
        );
    }

    return (
        navItems.map(item =>
            <NavLink to={item.link} key={item.link}
                className="flex items-center px-6 py-3 mb-1 text-sm font-semibold text-gray-500 bg-white hover:text-light-blue-400 focus:text-light-blue-500 focus:outline-none border-l-4 border-white transition-colors duration-150 -rounded-md"
                activeClassName="bg-cool-gray-50 text-light-blue-500 border-light-blue-500 hover:text-light-blue-500"
            >
                {item.icon}
                {item.title}
            </NavLink>
        )
    );
}

export default Navigation;