import { useState } from "react";

export default function ContactForm({onAddContact}){
    const [contact,setContact] = useState({
        name:'',
        phone:'',
    })

    function handleChange(e){
        const {name,value} = e.target;
        setContact((prev)=>({
            ...prev,
            [name]:value,
        }))
    }

    function handleSubmit(e){
        e.preventDefault();
        if(contact.name.trim() && contact.phone.trim()){
           const newContact = {
            id:Date.now(),
            name:contact.name.trim(),
            phone:contact.phone.trim()
           }
            onAddContact(newContact);
            setContact({name:'',phone:''});
        }
    }
    return(
        <>
        
            <form onSubmit={handleSubmit}>
                <label>Nombre: </label>
                <input
                type="text"
                name="name"
                value={contact.name}
                onChange={handleChange}
                /><br></br>
                <label>Teléfono: </label>
                <input
                type="number"
                name="phone"
                value={contact.phone}
                onChange={handleChange}
                /><br></br>
                <button type="submit">Añadir</button>
            </form>

        </>
    )
}