// La cartella  api  contiene i file responsabili del fetch con API.
// Significa che i file dentro questa cartella hanno come compito: 
//  - gestione endpoint
//  - metodi HTTP
//  - headers, body, query params
// MAI gestire qui dentro i JSON: loro sono compito dei services

const BASE_URL = import.meta.env.VITE_API_URL;

// GET -> voglio chiedere la lista degli studenti
export async function fetchStudents() {
    return fetch(`${BASE_URL}/students`);   
}

// GET -> voglio vedere un singolo studente (esempio di parametro nell'URL)
export function fetchStudentById(id){
    return fetch(`${BASE_URL}/students/${id}`);
}

// DELETE -> voglio cancellare un singolo studente (parametro nell'URL)
export function deleteStudentById(id){
    return fetch( `${BASE_URL}/students/${id}`,
                  { method: "DELETE" }
    );
}

// POST -> voglio salvare un nuovo studente (parametri nel body)
export function postStudent(student){
    return fetch( `${BASE_URL}/students`,
                    {
                        method: "POST",
                        headers: { "Content-Type" : "application/json" },
                        body: JSON.stringify(student)
                    }

    );
}

// PUT -> voglio modificare uno studente già creato (parametri nel body)
export function putStudent(id, student){
    return fetch( `${BASE_URL}/students/${id}`,
                    {
                        method: "PUT",
                        headers: { "Content-Type" : "application/json" },
                        body: JSON.stringify(student)
                    }

    );
}