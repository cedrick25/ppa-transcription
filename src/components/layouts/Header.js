import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import classnames from 'classnames';
import { AuthContext } from '../../contexts/AuthContext';
import { logOutUser } from '../../actions/AuthActions';

import BackIcon from '../partials/BackIcon';

const Header = ({ 
    title, 
    fixed, 
    innerPage = false,
    children
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrollOnTop, setScrollOnTop] = useState(true);
    const [auth, dispatch] = useContext(AuthContext);

    window.addEventListener('scroll', () => {
        // setScrollOnTop(window.scrollY < 72);
        setScrollOnTop(window.scrollY < 28);
    });

    return (
        // <header className={classnames('w-screen flex flex-wrap items-center justify-between px-2 py-3 navbar-expand-lg z-50 bg-white border-b', { 
        <header className={classnames('z-40 py-4 bg-white shadow-bottom', { 
            // 'bg-transparent'  : !isOpen  || scrollOnTop,
            // 'bg-gt-blue-400 dark:bg-gt-blue-500 shadow-md': !scrollOnTop || isOpen,
            // 'fixed'           : fixed, 
        })}>
            <div className="w-full xl:w-10/12 mx-auto flex flex-wrap px-4 md:px-3 items-center justify-between">
                <div className="w-full relative flex justify-between lg:w-auto lg:static lg:block lg:justify-start">
                    { 
                        !title 
                            ? <span className="text-sm font-bold leading-relaxed inline-block mr-4 py-2 whitespace-no-wrap uppercase text-white">Title</span> 
                            : innerPage
                                ? <div className="w-full flex">
                                    <Link to="/dashboard" className="text-sm font-bold leading-relaxed inline-block mr-4 py-2 whitespace-no-wrap uppercase text-white">
                                        <BackIcon aria-label="Back to Home"
                                            classes={classnames('stroke-current text-white inline-block ml-0 py-2 w-5 h-8', {
                                                'text-gt-blue-300 md:text-white': (innerPage && scrollOnTop && !isOpen)
                                            })}
                                        />
                                    </Link>
                                    <div className={classnames('m-auto font-medium text-lg text-white', {'text-gt-blue-300 md:text-white': innerPage && scrollOnTop && !isOpen})}>{title}</div>
                                </div>
                                : title
                    }
                    
                    {
                        children && 
                        <button type="button"
                            aria-label="Toggle Menu"
                            onClick={() => setIsOpen(!isOpen)}
                            className={classnames('navbar-toggle-x cursor-pointer text-xs leading-none px-3 py-1 border border-solid border-transparent rounded bg-transparent block lg:hidden outline-none focus:outline-none', {
                                'collapsed': !isOpen
                            })} 
                        >
                            <span className={classnames('icon-bar bg-gray-500', {'bg-gt-blue-300 md:bg-gray-500': innerPage && scrollOnTop && !isOpen})}></span>
                            <span className={classnames('icon-bar bg-gray-500', {'bg-gt-blue-300 md:bg-gray-500': innerPage && scrollOnTop && !isOpen})}></span>
                            <span className={classnames('icon-bar bg-gray-500', {'bg-gt-blue-300 md:bg-gray-500': innerPage && scrollOnTop && !isOpen})}></span>
                        </button>
                    }
                </div>
                
                {
                    children && 
                    <div className={classnames('lg:flex flex-grow items-center', {
                        'flex'  : isOpen, 
                        'hidden': !isOpen
                    })}>
                        <ul className="flex flex-col lg:flex-row list-none lg:ml-auto">
                            {
                                children.map((navItem, index) =>  navItem && 
                                    <li className="nav-item mx-3 my-2 flex items-center text-xs uppercase font-bold text-white hover:opacity-75 focus:outline-none" key={index} onClick={() => setIsOpen(false)}>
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
        </header>
    );
}

export default Header;