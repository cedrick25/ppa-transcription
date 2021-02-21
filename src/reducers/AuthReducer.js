const AuthReducer = (state, action) => {
    switch (action.type) {
        case 'SET_CURRENT_USER':
            return {
                ...state,
                // isAuthenticated: !isEmpty(action.payload),
                // isAuthenticated: action.payload,
                user: action.payload,
            };
        case 'SET_AUTH_LOADING':
            return {
                ...state,
                isLoading: action.payload,
            };
        default:
           return state;
    }
};

export default AuthReducer;