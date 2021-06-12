import SearchIcon from './icons/Search';

const SearchBox = ({ id, name, value, onChange, placeholder }) =>
    <div className="flex group text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2 ease-linear transition-all duration-20 shadow focus-within:border-light-blue-400 focus-within:text-light-blue-400 focus-within:shadow-none">
        <label htmlFor="search">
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