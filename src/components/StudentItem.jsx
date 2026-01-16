import {Link} from "react-router-dom";

export default function StudentItem({student, onDelete, onEdit}){
    return(
            <li>
                <Link to={`/students/${student.id}`}>
                    {student.name} - {student.course}
                </Link>
                <button onClick={() => onDelete(student.id)} style={{marginLeft:"1rem"}}>
                    Elimina
                </button>
                <button onClick={() => onEdit(student)} style={{marginLeft:"1rem"}}>
                    Modifica
                </button>
                <hr/>
            </li>
    );
}