<script setup lang="ts">

    defineProps({
        note: {
            type: Object,
            required: true
        }
    })

</script>

<template>

    <article class="note-card">
        <input type="text" class="card-title" v-model="note.title">
        <textarea type="text" class="card-content" v-model="note.content"></textarea>
        <input type="checkbox" v-model="note.marked">
    </article>


</template>



<style>
    .note-card{
        width: 90%;
        background-color: lightyellow;
        border: 2px solid #000022;
        padding: 20px 30px;
        margin-bottom: 10px;
        display:flex;
        flex-direction: column;
        justify-content: space-between;
        transition: all 0.2s;

        .card-title{
            background-color: transparent;
            text-align: center;
            border: none;
            font-size: 1.2rem;
            font-weight: bold;
            margin-bottom: 10px;
        }
        .card-content{
            background-color: transparent;
            border: 0.5px solid gray;
            font-size: 1.2rem;
            font-weight: bold;
            text-wrap: wrap;
            resize: none;
        }
        [type="checkbox"]{
            transform: scale(2) translaetX(-2px)
        }
    }
  .note-card:hover{
      border: 3px solid black;
      box-shadow: 0 0 10px;
    }
  .note-card:has(input:checked){
        border: 3px solid lightgray;
        background-color: lightgray;
        .card-title{
            font-weight:100;
        }
    }


</style>