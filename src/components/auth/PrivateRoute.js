import { useContext, useEffect } from 'react';
import { Route, Redirect, useLocation } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import { validateToken } from '../../actions/AuthActions';

const PrivateRoute = ({ component: Component, ...rest }) => {
    const [auth, authDispatch] = useContext(AuthContext);
    // const { isLoading } = auth;


    // // if loading is set to true (when our function useEffect(() => {}, []) is not executed), we are rendering a loading component;
    // if (isLoading) {
    //     return (
    //         <Route
    //             {...rest}
    //             render={() => {
    //                 <p>Loading...</p>
    //             }}
    //         />
    //     );
    // }

    // console.log(auth)

    const location = useLocation();

    useEffect(() => {
        // Check for token and keep user logged in
        const { jwtToken } = localStorage;
        if (jwtToken) {
            // validate token on every component mount i.e. page reload
            validateToken(authDispatch, jwtToken);
        }
    }, [location, authDispatch]);

    return (
        <Route
            {...rest}
            render={
                routeProps => (
                    auth.user 
                        // * We are spreading routeProps to be able to access this routeProps in the component.
                        ? <Component {...routeProps} />
                        : <Redirect to='/login' />
                )
            }
        />
    );
};

export default PrivateRoute;