const generateOtp = (digits = 4) => {
    let password = '';

    for (let index = 0; index < digits; index++) {
        password += Math.floor((Math.random() * 9) + 1);
    }
    
    return password;
}

export default generateOtp;