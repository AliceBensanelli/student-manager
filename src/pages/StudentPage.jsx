import { useEffect, useState } from "react";
import { getStudents, deleteStudent, createStudent, updateStudent } from "../services/studentService";
import StudentList from "../components/StudentList";
import StudentForm from "../components/StudentForm";
import Loader from "../components/Loader";

export default function StudentPage(){
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [editingStudent, setEditingStudent] = useState(null);

    const fetchData = async() => {
        setLoading(true);

        try
        {
            const data = await getStudents();
            setStudents(data);
        }
        catch(err)
        {
            console.log("Errore caricamento studenti: " + err);
            alert("Errore nel caricamento dei dati");
        }
        finally
        {
            setLoading(false);
        }
    }
    useEffect(() => {fetchData();},[]);

    // Click su Elimina: cosa deve succedere?
    const handleDelete = async (id) =>{
        if(window.confirm("Sei sicuro di voler eliminare questo studente?"))
        {
            try{
                await deleteStudent(id);
                fetchData();
            }
            catch(err)
            {
                console.log("Errore nell'eliminazione: ", err);
                alert("Ops, è immortale");
            }
        }
    };

    // Gestione del form di inserimento dati o della modifica
    const handleFormSubmit = async (studentData) => {
        try
        {
            if(editingStudent)
            {
                await updateStudent(editingStudent.id, studentData);
                setEditingStudent(null);
            }
            else
            {
                await createStudent(studentData);
            }

            fetchData();
        }
        catch(err)
        {
            console.log("Errore nella creazione/modifica dello studente", err);
            alert("Errore nel salvataggio");
        }
    };

    // Click sul Modifica: cosa faccio?
    const handleEditClick = (student) => { setEditingStudent(student) };

    // Filtro dinamico (in questo caso solo per il nome)
    const filteredStudents = students.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));

    if(loading)
        return <Loader />

    return(
        <div>
            <h2>Studenti</h2>
            {/*Ricerca per il nome*/}
            <label>Cerca: </label>
            <input  type="text" placeholder="Cerca.." value={search} 
                    onChange={(e) => setSearch(e.target.value)}
                    style={{marginBottom: "1rem", padding: "0.5rem", width: "250px"}}/>

            {/*Form di creazione di uno studente */}
            <br/>
            <span>Inserisci un nuovo Studente</span>
            <StudentForm onSubmit={handleFormSubmit} initialData={editingStudent}/>

            {/*Lista Studenti*/}
            <StudentList students={filteredStudents} onDelete={handleDelete} onEdit={handleEditClick} />
        </div>
    );
}