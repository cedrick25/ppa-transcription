import axios from 'axios';

export const getUserProfile = () => {
    console.log(axios.defaults.headers.common)
    axios
        .get('/api/user/profile')
        .then(response => {
            console.log(response)
        })
        .catch(error => {
            console.log(error);
        })
}