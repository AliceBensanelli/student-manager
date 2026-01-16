// La cartella  services  contiene tutti i file che si occupano della logica di business,
//  cioè tutta la logica che riguarda la gestione dei dati.

// In generale i services sfruttano i metodi delle api per ricevere o inviare dati e poi
//  coi dati ricevuti, decidono cosa far fare all'applicativo.
// Servono anche per centralizzare la logica applicativa, tenendo il resto del progetto 
//  più pulito.

import {fetchStudents, 
        fetchStudentById,
        deleteStudentById,
        postStudent, 
        putStudent
    } from "../api/studentApi";

export async function getStudents() {
    // Salvo qui la risposta del metodo api
    const res = await fetchStudents();
    console.log("Service riceve da api questo: " + res);

    // Questo if controlla che il risultato dell'api sia valido
    //  (se nell'api avete messo il metodo .json() questo if sarà sempre FALSE, dando errore)
    if(!res.ok)
        throw new Error("Errore nel caricamento dei dati");

    return res.json();
}

export async function getStudent(id){
    const res = await fetchStudentById(id);

    if(!res.ok)
        throw new Error("Errore: Studente non trovato (ID cercato: " + id + ")");

    return res.json();
}

export async function deleteStudent(id){
    const res = await deleteStudentById(id);

    if(!res.ok)
        throw new Error("Errore nel cancellare lo studente");
}

export async function createStudent(student) {
    const res = await postStudent(student);

    if(!res.ok)
        throw new Error("Errore nel service alla creazione");

    return res.json;
}

export async function updateStudent(id, student) {
    const res = await putStudent(id, student);

    if(!res.ok)
        throw new Error("Errore nel service alla modifica");

    return res.json;
}