import { useState, useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import classnames from 'classnames';
import { AuthContext } from '../../contexts/AuthContext';
import { logOutUser } from '../../actions/AuthActions';
import Dropdown from '../partials/Dropdown';

const Header = ({ title, children }) => {
    const [auth, dispatch] = useContext(AuthContext);
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    // const [scrollOnTop, setScrollOnTop] = useState(true);

    // window.addEventListener('scroll', () => {
    //     // setScrollOnTop(window.scrollY < 72);
    //     setScrollOnTop(window.scrollY < 28);
    // });

    useEffect(() => {
        // console.log(location)
        setIsOpen(false);
    }, [location]);

    return (
        <>
            <header className="z-50 py-4 bg-white shadow-sm">
                <div className="w-full mx-auto flex flex-wrap px-4 md:px-5 items-center justify-between">
                    <div className="w-full relative flex justify-between lg:justify-end">
                        <button type="button"
                            aria-label="Toggle Menu"
                            onClick={() => setIsOpen(!isOpen)}
                            className={classnames('navbar-toggle-x cursor-pointer text-xs leading-none py-1 border border-solid border-transparent bg-transparent block lg:hidden outline-none focus:outline-none', {
                                'collapsed': !isOpen
                            })}
                        >
                            <span className="icon-bar bg-gray-500"></span>
                            <span className="icon-bar bg-gray-500"></span>
                            <span className="icon-bar bg-gray-500"></span>
                        </button>

                        <div className="block lg:hidden">
                            {title || <span className="text-sm font-bold leading-relaxed inline-block mr-4 py-2 whitespace-no-wrap uppercase text-white">Title</span>}
                        </div>

                        <span className="hidden lg:block text-sm mr-4 mt-1 font-semibold">{auth.user.first_name + ' ' + auth.user.last_name}</span>

                        <Dropdown
                            onClick={() => setIsOpen(false)}
                            toggleClassName="rounded-full shadow"
                            dropdownClassName="w-48"
                        >
                            <div className="px-4 py-3">
                                <p className="text-sm leading-5">Signed in as</p>
                                <p className="text-sm font-medium leading-5 text-gray-900 truncate">{auth.user.email}</p>
                            </div>
                            <div className="py-1">
                                {/* <span className="text-gray-700 flex justify-between w-full px-4 py-2 text-sm leading-5 text-left cursor-pointer" role="menuitem" >Account settings</span> */}
                                <span role="menuitem" tabIndex="-1" className="flex justify-between w-full px-4 py-2 text-sm leading-5 text-left text-gray-700 cursor-not-allowed opacity-50" aria-disabled="true">Account settings</span>
                            </div>
                            <div className="py-1">
                                <span className="text-gray-700 flex justify-between w-full px-4 py-2 text-sm leading-5 text-left cursor-pointer hover:bg-cool-gray-50" role="menuitem" onClick={() => logOutUser(dispatch)}>Sign out</span>
                            </div>
                        </Dropdown>
                    </div>
                </div>
            </header>
            <aside className={classnames('fixed inset-y-0 z-40 flex-shrink-0 w-64 mt-16 overflow-y-auto bg-white dark:bg-gray-800 lg:hidden transition-all duration-300 transform origin-left', {
                '-translate-x-64': !isOpen
            })}>
                <nav className="flex-grow md:block md:overflow-y-auto pt-3">
                    {children}
                </nav>
            </aside>
        </>
    );
}

export default Header;