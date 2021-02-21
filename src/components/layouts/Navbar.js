import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import classnames from 'classnames';
import { AuthContext } from '../../contexts/AuthContext';
import { logOutUser } from '../../actions/AuthActions';

import BackIcon from '../partials/BackIcon';

const Navbar = ({ 
    title, 
    fixed, 
    innerPage = false,
    children
}) => {
    const [navbarOpen, setNavbarOpen] = useState(false);
    const [scrollOnTop, setScrollOnTop] = useState(true);
    const [auth, dispatch] = useContext(AuthContext);

    window.addEventListener('scroll', () => {
        // setScrollOnTop(window.scrollY < 72);
        setScrollOnTop(window.scrollY < 28);
    });

    return (
        <nav className={classnames('w-screen flex flex-wrap items-center justify-between px-2 py-3 navbar-expand-lg z-50 md:bg-gt-blue-400 md:dark:bg-gt-blue-500', { 
            'bg-transparent'  : !navbarOpen  || scrollOnTop,
            'bg-gt-blue-400 dark:bg-gt-blue-500 shadow-md': !scrollOnTop || navbarOpen,
            'fixed'           : fixed, 
        })}>
            <div className="w-full lg:w-10/12 mx-auto flex flex-wrap px-4 md:px-3 items-center justify-between">
                <div className="w-full relative flex justify-between lg:w-auto lg:static lg:block lg:justify-start">
                    { 
                        !title 
                            ? <span className="text-sm font-bold leading-relaxed inline-block mr-4 py-2 whitespace-no-wrap uppercase text-white">Title</span> 
                            : innerPage
                                ? <div className="w-full flex">
                                    <Link to="/dashboard" className="text-sm font-bold leading-relaxed inline-block mr-4 py-2 whitespace-no-wrap uppercase text-white">
                                        <BackIcon aria-label="Back to Home"
                                            classes={classnames('stroke-current text-white inline-block ml-0 py-2 w-5 h-8', {
                                                'text-gt-blue-300 md:text-white': (innerPage && scrollOnTop && !navbarOpen)
                                            })}
                                        />
                                    </Link>
                                    <div className={classnames('m-auto font-medium text-lg text-white', {'text-gt-blue-300 md:text-white': innerPage && scrollOnTop && !navbarOpen})}>{title}</div>
                                </div>
                                : title
                    }
                    
                    {
                        children && 
                        <button type="button"
                            aria-label="Toggle Menu"
                            onClick={() => setNavbarOpen(!navbarOpen)}
                            className={classnames('navbar-toggle-x cursor-pointer text-xs leading-none px-3 py-1 border border-solid border-transparent rounded bg-transparent block lg:hidden outline-none focus:outline-none', {
                                'collapsed': !navbarOpen
                            })} 
                        >
                            <span className={classnames('icon-bar bg-white', {'bg-gt-blue-300 md:bg-white': innerPage && scrollOnTop && !navbarOpen})}></span>
                            <span className={classnames('icon-bar bg-white', {'bg-gt-blue-300 md:bg-white': innerPage && scrollOnTop && !navbarOpen})}></span>
                            <span className={classnames('icon-bar bg-white', {'bg-gt-blue-300 md:bg-white': innerPage && scrollOnTop && !navbarOpen})}></span>
                        </button>
                    }
                </div>
                
                {
                    children && 
                    <div className={classnames('lg:flex flex-grow items-center', {
                        'flex'  : navbarOpen, 
                        'hidden': !navbarOpen
                    })}>
                        <ul className="flex flex-col lg:flex-row list-none lg:ml-auto">
                            {
                                children.map((navItem, index) =>  navItem && 
                                    <li className="nav-item mx-3 my-2 flex items-center text-xs uppercase font-bold text-white hover:opacity-75 focus:outline-none" key={index} onClick={() => setNavbarOpen(false)}>
                                        {navItem}
                                    </li>
                                )
                            }
                            
                            {
                                auth &&
                                <button type="button"
                                    className="mx-3 my-2 flex items-center text-xs uppercase font-bold text-white hover:opacity-75 focus:outline-none" 
                                    onClick={() => logOutUser(dispatch)}
                                >
                                    Log out
                                </button>
                            }
                        </ul>
                    </div>
                }
            </div>
        </nav>
    );
}

export default Navbar;