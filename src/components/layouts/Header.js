import { useState, useContext } from 'react';
import classnames from 'classnames';
import { AuthContext } from '../../contexts/AuthContext';
import { logOutUser } from '../../actions/AuthActions';
import Dropdown from '../partials/Dropdown';

const Header = ({ title, children }) => {
    const [auth, dispatch] = useContext(AuthContext);
    const [isOpen, setIsOpen] = useState(false);
    // const [scrollOnTop, setScrollOnTop] = useState(true);

    // window.addEventListener('scroll', () => {
    //     // setScrollOnTop(window.scrollY < 72);
    //     setScrollOnTop(window.scrollY < 28);
    // });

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

                        <Dropdown
                            name={auth.user}
                            onLogOut={() => logOutUser(dispatch)}
                            onClick={() => setIsOpen(false)}
                        />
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