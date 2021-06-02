const SideBar = ({ title = 'Title', children }) => {
    return (
        <aside className="z-30 flex-shrink-0 hidden w-64 overflow-y-auto bg-white lg:block shadow">
            <div className="flex-shrink-0 p-5 flex flex-row items-center justify-between">{title}</div>

            <nav className="flex-grow md:block md:overflow-y-auto">
                {children}
            </nav>
        </aside>
    );
};
export default SideBar;