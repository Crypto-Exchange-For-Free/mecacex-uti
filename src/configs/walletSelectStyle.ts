const SelectStyles = {
    option: (provided, state) => ({
        ...provided,
        backgroundColor: state.isFocused
            ? 'rgba(255, 255, 255, 0.03)'
            : 'var(--main-background-color)',
        color: '#fff',
        cursor: 'pointer',
        fontSize: 'var(--fs-text)',
    }),
    control: (provided, state) => {
        return {
            ...provided,
            height: 52,
            border: 'none',
            backgroundColor: 'rgba(35, 37, 48, 1)',
            borderRadius: 10,
            borderColor: state.isFocused ? 'var(--primary-color)' : 'none',
            boxShadow: state.isFocused ? '0 0 0 1px var(--primary-color)' : 'none',
        };
    },
    valueContainer: (provided, state) => ({
        ...provided,
        paddingLeft: 18,
        height: 32,
    }),
    indicatorSeparator: (provided, state) => ({
        ...provided,
        backgroundColor: 'transparent',
    }),
    placeholder: (provided, state) => ({
        ...provided,
        color: 'rgba(101, 107, 126, 1)',
        fontSize: 15,
    }),
    singleValue: (provided, state) => ({
        ...provided,
        fontSize: 'var(--fs-text)',
        // border: '1px solid #4A505',
        color: '#fff',
    }),
    menu: (provided, state) => ({
        ...provided,
        // border: '1px solid #4A505',
        color: '#fff',
        backgroundColor: 'rgba(35, 37, 48, 1)',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
    }),
    input: (provided, state) => ({
        ...provided,
        color: '#fff',
    }),
    menuPortal: (provided, state) => ({
        ...provided,
        zIndex: 9999,
    }),
};

export default SelectStyles;
