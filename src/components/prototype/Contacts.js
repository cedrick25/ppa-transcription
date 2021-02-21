import ContactForm from './ContactForm';
import ContactTable from './ContactTable';
import ContactProvider from '../../contexts/ContactContext';

export default function Contacts() {
    return (
        <ContactProvider>
            <ContactForm />
            <ContactTable />
        </ContactProvider>
    );
}