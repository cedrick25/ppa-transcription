const numberFormat = (number, decimals) => number.toFixed(decimals).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

export default numberFormat;