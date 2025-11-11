
export default function ContactList({contacts,onItem}){
    if(contacts.length===0){
        return 'No hay contactos todavía';
    }
    return(
        <>
        <ul>
            {contacts.map(contact=>(
                <li key={contact.id}>{contact.name}
                
                <button onClick={()=>onItem(contact.id)}>Ver Contacto</button>
                </li>
            ))}


        </ul>
            
        </>
    )
}