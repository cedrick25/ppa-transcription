import { useState, useContext } from 'react';
import { ContactContext } from '../../contexts/ContactContext';

export default function ContactTable() {
    // Subscribe to 'contacts' state and access dispatch function
    const [state, dispatch] = useContext(ContactContext);
    // Declare a local state to be used internally by this component
    const [selectedId, setSelectedId] = useState();

    const delContact = id => {
        dispatch({
            type: 'DEL_CONTACT',
            payload: id,
        });
    };

    const onRemoveUser = () => {
        delContact(selectedId);

        // Clear selection
        setSelectedId(null); 
    };

    const rows = state.contacts.map(contact => (
        <tr key={contact.id}
            onClick={() => setSelectedId(contact.id)}
            active={contact.id === selectedId}
        >
            <td>{contact.id}</td>
            <td>{contact.name}</td>
            <td>{contact.email}</td>
        </tr>
    ));

    return (
        <table>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Email</th>
                </tr>
            </thead>
            <tbody>{rows}</tbody>
            <tfoot>
                <tr>
                    <td colSpan="4">
                        <button disabled={!selectedId} onClick={onRemoveUser}>Remove User</button>
                    </td>
                </tr>
            </tfoot>
        </table>
    );
}