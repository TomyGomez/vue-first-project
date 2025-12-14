import {defineStore} from "pinia";
import {ref} from "vue";
import type {Note} from "../interfaces/note";


export const useNoteStore = defineStore('notes',
    () => {

        const API_URL = 'https://caaee0fe14bbce3fd3b7.free.beeceptor.com/api/notes/';

        const notes = ref<Note[]>([]);
        const loading = ref<boolean>(false);
        const error= ref<boolean>(false);


        const getNotes = async() => {
            try{
                loading.value = true;
                //llamamos a la api
                const response = await fetch(API_URL);
                //transformamos la respuesta en json
                const data = await response.json();
                //asignamos los datos al array de notes
                notes.value = data.reverse();

                loading.value = false;
                error.value = false;
            }
            catch(err){
                //loadaing en false para que realmente muestre el error
                loading.value = false;
                error.value = true;
            }
        }

    // genera id random
    const createId = () :string => {
        return Date.now().toString(36) + Math.random().toString(36).slice(2);
    }

    const addNote = async(title: string, content: string) =>{
    
        const newNote: Note = {
            id: createId(),
            title,
            marked: false,
            content,
        };
        try{
            await fetch(API_URL, {
                method: 'POST',
                body: JSON.stringify(newNote),
                
                })
            getNotes();
        }catch(err){
            error.value = true;
        }
    }



    //original
    // const addNote = (title: string) =>{
    //     // agregamos al principio del array
    //     notes.value.unshift({
    //         id: createId(),
    //         title,
    //         marked: false,
    //         content: ''
    //     })
    // }

    return{
        notes,
        createId,
        addNote,
        getNotes,
        loading,
        error,
    };

},
    // {   
    //     persist:true
    // }
);