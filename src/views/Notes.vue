<script setup lang="ts">
import CreateNote from '../components/CreateNote.vue';
import HeaderComponent from '../components/HeaderComponent.vue';
import NoteCard from '../components/NoteCard.vue';
import {useNoteStore} from '../stores/note.store';
import {onMounted} from 'vue';

const noteStore = useNoteStore();

onMounted(async()=>{
    await noteStore.getNotes();
})

</script>

<template>
 <HeaderComponent/>
    
    <section id="notes-page">
        <h2>Notes</h2>

        <h2 v-if="noteStore.loading">Cargando...</h2>
        <h2 v-else-if="noteStore.error">Algo ha ido mal</h2>
        <ul v-else class="note-lit">
            <li><CreateNote/></li>
            <li v-for="note in noteStore.notes" :key="note.id">
                <NoteCard :note="note"> </NoteCard>
            </li>
            <li v-if="!noteStore.notes.length" class="empty-msg">
                <h2>No hay nada que mostrar. Escribi tu primera Nota!</h2>
            </li>
        </ul>

    </section>

</template>


<style scoped>
    #notes-page{
    padding: 40px;
    display: flex;
    flex-direction: column;
    align-items:center;

  .title{
    margin-bottom: 50px;
    text-align: center;
  }

  .note-list{
   background-image: url("url o path corcho o pantalla");
   border: 10px solid brown;
   width: 70%;
   min-width: 450px;
   padding: 30px;
   flex-direction: column;
   align-items: center;
   gap: 20px;

    .empty-msg{
        text-align: center;
        color: gray;
        font-weight: lighter;
        font-size: 1.5rem;
    }
   }
  }

</style>