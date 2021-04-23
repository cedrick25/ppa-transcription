import { useState, useContext } from 'react';
import classnames from 'classnames';
import { AuthContext } from '../../contexts/AuthContext';
import { logOutUser } from '../../actions/AuthActions';
import Dropdown from '../partials/Dropdown';

const Header = ({ title }) => {
    const [auth, dispatch] = useContext(AuthContext);
    const [isOpen, setIsOpen] = useState(false);
    // const [scrollOnTop, setScrollOnTop] = useState(true);

    // window.addEventListener('scroll', () => {
    //     // setScrollOnTop(window.scrollY < 72);
    //     setScrollOnTop(window.scrollY < 28);
    // });

    return (
        <header className="z-40 py-4 bg-white shadow-sm">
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
                    />
                </div>
            </div>
        </header>
    );
}

export default Header;