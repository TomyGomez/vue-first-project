<script setup lang="ts">
    import {ref} from "vue";
    import { useNoteStore } from "../stores/note.store";

    const title = ref('');
    const content = ref('');
    const noteStore = useNoteStore();

    const handleSubmit = () => {
        noteStore.addNote(title.value, content.value);
        title.value = '';
        content.value = '';

    }
</script>


<template>
    <form class="note-form" @submit.prevent="handleSubmit">
        <input
            type="text"
            class="note-title"
            placeholder="Nuevo titulo"
            v-model="title"
         />
        <textarea
            type="text"
            class="note-content"
            placeholder="Nuevo contenido"
            v-model="content"
         ></textarea>
        <button class="create-btn">+</button>
    </form> 

</template>


<style>

.note-form {
    width: 600px;
    background-color: rgb(191, 231, 191);
    border: 3px solid rgb(7, 72, 110);
    padding: 20px 30px;
    margin-bottom: 60px;
    display: flex;
    justify-content: space-between;
    transition: all 0.2s;
    flex-direction: column;
    align-items: flex-start;

  .note-title {
    width: 100%;
    background-color: transparent;
    border: none;
    font-size: 1rem;
    font-weight: bold;
    text-align: center;
    margin-bottom: 10px;
  }

  .note-content{
    width: 100%;
    background-color: transparent;
    border: none;
    font-size: 1rem;
    font-weight: bold;
    margin-bottom: 10px;


  }

  .create-btn {
    width: 30px;
    height: 30px;
    font-size: 1.5rem;
    background-color:rgb(70, 151, 70);
    color: white;
    display: flex;
    align-items: center;
  }

}

  .create-btn:hover {
    background-color: darkgreen;
  }

  .create-btn:active{
    background-color:green;
  }

  .note-form:hover {
    border: 3px solid black;
    box-shadow: 0 0 10px;
}

</style>