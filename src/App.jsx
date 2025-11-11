import { useState } from 'react'
import './App.css'
import ContactForm from './Contact/ContactForm'
import ContactItem from './Contact/ContactItem'
import ContactList from './Contact/ContactList'

function App() {
    const [contacts,setContacts]=useState([]);
    const [contactSelected,setContactSelected] = useState(null);

    //Añadir Contacto
    function handleAddContact(newContact){
      setContacts((prev)=>[...prev,newContact]);
    }

    //Eliminar Contacto
    function handleDeleteContact(id){
      setContacts((prev)=>prev.filter((c)=>c.id!==id))
      setContactSelected(null);
    }

    function handleViewContact(id){
      const contact = contacts.find(c=>c.id===id);
      setContactSelected(contact);
    }
  return (
    <>
    <h1>📒 Gestor de Contactos</h1>
      <ContactForm onAddContact={handleAddContact}></ContactForm>
      <ContactList contacts={contacts} onItem={handleViewContact}></ContactList>
      <ContactItem onDelete={handleDeleteContact} contact={contactSelected}></ContactItem>
    </>
  )
}

export default App
