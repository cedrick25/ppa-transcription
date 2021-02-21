import { createContext, useEffect, useReducer } from 'react';
import AuthReducer from '../reducers/AuthReducer';
import { validateToken } from '../actions/AuthActions';

export const AuthContext = createContext({});

const initialState = {
    isLoading: false,
    isAuthenticated: false,
    user: localStorage.getItem('authData') || '',
};

const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(AuthReducer, initialState);

    //2. if object with key 'authData' exists in localStorage, we are putting its value in auth.data and we set loading to false. 
    //This function will be executed every time component is mounted (every time the user refresh the page);
    useEffect(() => {
        // Check for token and keep user logged in
        const { jwtToken } = localStorage;
        if (jwtToken) {
            // validate token on every component mount i.e. page reload
            validateToken(dispatch, jwtToken);
        }
    }, []);

    // 1. when **auth.user** changes we are setting **auth.user** in localStorage with the key 'authData'.
    useEffect(() => {
        localStorage.setItem('authData', state.user);
    }, [state.user]);

    return (
        <AuthContext.Provider value={[state, dispatch]}>
            {children}
        </AuthContext.Provider>
    )
};

export default AuthProvider;