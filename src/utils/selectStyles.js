const selectStyles = {
    control: (styles, state) => ({
        ...styles,
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: state.isFocused ? '#38BDF8' : 'white',
        borderRadius: '0.375rem',
        boxShadow: 'none',
        padding: '0 0.125rem',
        ':hover': {
            borderColor: state.isFocused ? '#38BDF8' : 'white',
        },
    }),
    multiValue: (styles) => ({
        ...styles,
        backgroundColor: '#0EA5E9',
        borderRadius: '0.375rem',
    }),
    multiValueLabel: (styles) => ({
        ...styles,
        color: 'white',
    }),
    multiValueRemove: (styles, { data }) => ({
        ...styles,
        borderRadius: '0.375rem',
        color: 'white',
        ':hover': {
            backgroundColor: '#38BDF8',
            cursor: 'pointer'
        },
    }),
};

export default selectStyles;