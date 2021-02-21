import { useState, useContext } from 'react';
import { ContactContext } from '../../contexts/ContactContext';

const useFormInput = initialValue => {
    const [value, setValue] = useState(initialValue);

    const handleChange = e => {
        setValue(e.target.value);
    };
    const handleReset = () => {
        setValue('');
    };

    return {
        value,
        onChange: handleChange,
        onReset: handleReset,
    };
};

export default function ContactForm() {
    const name  = useFormInput('');
    const email = useFormInput('');

    const [state, dispatch] = useContext(ContactContext);

    const onSubmit = e => {
        e.preventDefault();

        dispatch({
            type: 'ADD_CONTACT',
            payload: {
                id: Math.random(10),
                name: name.value,
                email: email.value,
            }
        });

        name.onReset();
        email.onReset();
    };

    console.log(state);

    return (
        <form onSubmit={onSubmit} className="pt-20">
            <input type="name" {...name} placeholder="Enter Name"/>
            <input type="email" {...email} placeholder="Enter Email"/>
            <button>New Contact</button>
        </form>
    );
};