import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getStudent } from "../services/studentService";
import Loader from "../components/Loader";

export default function StudentDetailPage(){
    // Leggo dall'URL tramite useParams() il valore del parametro (nel nostro caso id)
    const {id} = useParams();
    // Creo uno studente e il suo set, li imposto null grazie a useState()
    const [student, setStudent] = useState(null);

    // Tramite useEffect() scrivo una arrow function che chiami il metodo
    //  getStudente() del service, quando il metodo restituisce il dato trovato
    //  grazie a setStudent() modifichiamo il valore che ha student.
    //  A questo punto student ha 2 opzioni: 
    //      carico(trovato nel DB)
    //      null(non presente nel DB)
    useEffect(() => {getStudent(id).then(data=>setStudent(data))},[id]);

    if(!student)
        return <Loader />;

    return(
        <div>
            <h2>{student.name}</h2>
            <p>Email: {student.email}</p>
            <p>Corso: {student.course}</p>
        </div>
    );
}