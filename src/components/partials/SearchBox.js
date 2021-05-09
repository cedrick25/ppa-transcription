import SearchIcon from './icons/SearchIcon';

const SearchBox = ({ id, name, value, onChange, placeholder }) =>
    <div className="flex group text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2 mt-2 ease-linear transition-all duration-20 shadow focus-within:border-light-blue-400 focus-within:text-light-blue-400 focus-within:shadow-none">
        {/* <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg> */}

        <label htmlFor="search" className="">
            <SearchIcon className="h-5 w-4"/>
        </label>

        <input type="text"
            className="ml-3 focus:outline-none flex-grow text-gray-900"
            id={id || 'search'}
            name={name || 'search'}
            placeholder={placeholder || 'Search'}
            value={value}
            onChange={onChange}
            autoComplete="off"
            autoCapitalize="off"
        />
    </div>

export default SearchBox;