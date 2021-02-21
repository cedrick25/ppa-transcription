import { useReducer, createContext } from 'react';

export const ContactContext = createContext();

const initialState = {
    contacts: [
        {
            id: '69',
            name: 'Ray Caballero',
            email: 'raycaballero@rocketmail.com',
        },
        {
            id: '24',
            name: 'Yna Regalado',
            email: 'rgnargld@gmail.com',
        },
    ],
    loading: false,
    error: null,
};

const reducer = (state, action) => {
    switch (action.type) {
        case 'ADD_CONTACT':
            return {
                contacts: [...state.contacts, action.payload]
            };
        case 'DEL_CONTACT':
            return {
                contacts: state.contacts.filter(
                    contact => contact.id !== action.payload
                )
            };
        case 'START':
            return {
                loading: true
            };
        case 'COMPLETE':
            return {
                loading: false
            };
        default:
            throw new Error();
    }
};

const ContactProvider = props => {
    const [state, dispatch] = useReducer(reducer, initialState);
    
    return (
        <ContactContext.Provider value={[state, dispatch]}>
            {props.children}
        </ContactContext.Provider>
    );
};

export default ContactProvider;
