import { useState } from "react";

export default function ContactItem({onDelete,contact}){
    
    if (!contact) {
    return <p>No hay contacto seleccionado.</p>;
  }

    return(
        <>  <h3>Contacto</h3>
            <span>Id: {contact.id}</span><br></br>
            <span>Nombre: {contact.name}</span><br></br>
            <span>Teléfono: {contact.phone}</span><br></br>
            <button onClick={()=>onDelete(contact.id)}>Eliminar</button>
        </>
    )
}