import StudentItem from "./StudentItem";

export default function StudentList({students, onDelete, onEdit}){
    return(
        <ul>
            {students.map((s) => (<StudentItem key={s.id} student={s} onDelete={onDelete} onEdit={onEdit}/>))}
        </ul>
    );
}