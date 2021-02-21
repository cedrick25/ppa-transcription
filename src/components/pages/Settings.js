import { useState } from 'react';
import classnames from 'classnames';

const Settings = () => {
    const [mode, setMode] = useState(document.querySelector('html').classList.contains('dark') ? 'dark' : 'light');

    const toggleMode = (switchTo = ((mode === 'dark') ? 'light' : 'dark')) => {
        setMode(switchTo);
        if (switchTo === 'dark') {
            document.querySelector('html').classList.add('dark');
        } else {
            document.querySelector('html').classList.remove('dark');
        }
    }

    return (
        <div className="px-3 py-20 md:px-0 md:pt-0">
            <div className="my-auto px-5 py-3 lg:px-16 w-full">
                <div className="flex mt-5">
                    <p className="mt-3 font-medium text-warm-gray-600 dark:text-gray-400 mb-2">Theme</p>
                    <div className="flex ml-auto">
                        <div className="text-xs bg-white dark:bg-warm-gray-600 text-gray-500 dark:text-white leading-none border-2 border-gray-200 dark:border-gray-700 shadow-sm rounded-full inline-flex p-1 mx-auto">
                            <button type="button"
                                onClick={() => toggleMode('light')}
                                className={classnames('inline-flex items-center transition-colors duration-100 ease-in focus:outline-none  rounded-full px-5 py-2', {
                                    'bg-gt-blue-400 text-white': mode === 'light'
                                })}
                            >Light</button>
                            <button type="button"
                                onClick={() => toggleMode('dark')}
                                className={classnames('inline-flex items-center transition-colors duration-100 ease-in focus:outline-none  rounded-full px-5 py-2', {
                                    'bg-gt-blue-400 text-white': mode === 'dark'
                                })}
                            >Dark</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;