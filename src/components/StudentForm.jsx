import {useEffect, useState} from "react";

export default function StudentForm({ onSubmit, initialData }){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [course, setCourse] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmit({id: initialData?.id, name,email,course});

        if(!initialData)
        {
            setName("");
            setEmail("");
            setCourse("");
        }
    };

    // Aggiorna il form con i dati dello studente da modificare
    useEffect(() => {
        if(initialData)
        {
            setName(initialData.name || "");
            setEmail(initialData.email || "");
            setCourse(initialData.course || "");
        }
    },[initialData]);

    return(
        <form onSubmit={handleSubmit}>
            <input placeholder="Nominativo.." value={name} onChange={e => setName(e.target.value)}/>
            <input placeholder="Recapito Email.." value={email} onChange={e => setEmail(e.target.value)} type="email"/>
            <input placeholder="Corso Seguito.." value={course} onChange={e => setCourse(e.target.value)}/>

            <button type="submit">Salva</button>
        </form>
    );
}