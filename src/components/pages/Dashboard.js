import Wallet from '../layouts/Wallet';
import EventList from '../layouts/MatchList';

const Dashboard = () => {
    return (
        <div className="px-3 md:px-0">
            <Wallet />
            <EventList />
        </div>
    );
};

export default Dashboard;