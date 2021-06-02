import axios from 'axios';
import jwt_decode from 'jwt-decode';
import setAuthToken from '../utils/setAuthToken';

// Set Auth Loading 
export const setLoading = (dispatch, status) => dispatch({ 
    type: 'SET_AUTH_LOADING',
    payload: status
});

export const validateToken = (dispatch, token) => {
    // Decode token and expiration date
    // const { email, exp } = jwt_decode(token);
    const { 
        UA_ID: id, 
        UA_USREMAILADDRESS: email, 
        UA_USER_TYPE_ID: user_type, 
        UAD_FNAME: first_name, 
        UAD_LNAME: last_name, 
        API_TIME_EXPIRE: exp 
    } = jwt_decode(token);

    // Get current time in milliseconds
    const currentTime = Date.now();

    // console.log(jwt_decode(token))

    // console.log(exp);
    // console.log(currentTime);

    // Check if token is already expired
    if (exp < currentTime) {
        logOutUser(dispatch);
    } else {
        setCurrentUser(dispatch, {
            id,
            email,
            user_type,
            first_name,
            last_name,
        });
        setAuthToken(token);
        localStorage.setItem('authData', email);
        // console.log('token valid')
    }
};

// Set Current user
export const setCurrentUser = (dispatch, user) => {
    dispatch({ 
        type: 'SET_CURRENT_USER',
        payload: user
    });
};

// Login - get user token
export const logInUser = (dispatch, userData, history) => {
    setLoading(dispatch, true);

    axios
        .post('/api/auth/signin', userData)
        .then(response => {
            const { username, token } = response.data;
            
            // console.log(jwt_decode(token))
            
            setAuthToken(token);
            setCurrentUser(dispatch, username);
            
            history.replace('/dashboard');

            setLoading(dispatch, false);
        })
        .catch(error => {
            // console.log(error);

            setLoading(dispatch, false);
        })
};

export const logOutUser = dispatch => {
    // Remove token from local storage
    localStorage.removeItem('jwtToken');

    // Remove auth header for future requests
    setAuthToken(false);

    // set current user to empty object {} which will set isAuthenticated to false
    setCurrentUser(dispatch, '');
}