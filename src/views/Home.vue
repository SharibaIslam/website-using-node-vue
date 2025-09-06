<template>
    <div class="bg-orange-50 flex flex-col">
        <h1 class="text-5xl font-bold mt-20 mb-16 text-center font-serif italic text-amber-900 break-words animate-slideIn text-stroke-red">
          Book Summaries Hub <br /> Explore Every Genre
        </h1>
        <h2 class="text-xl font-light mb-16 text-center font-sans italic text-amber-800 break-words animate-blink">
          Dive into the world of books with concise and engaging summaries across all genres! <br /> From thrilling mysteries and heartwarming romances to mind-bending sci-fi and insightful non-fiction, <br /> we bring you the essence of every great read. Discover your next favorite book today!
        </h2>
    </div>
    <div class="bg-orange-50 grid grid-cols-1 md: grid-cols-4 gap-5 p-4">
      <div v-for="offerItem of offerItems" :key="offerItem.id" class="bg-white shadow rounded-xl" >
        <router-link :to="{name: 'mealDetails', params: {id: offerItem.id}}">
          <img :src="offerItem._image" :alt="_name" class="rounded-t-xl w-full h-29 object-cover">
        </router-link>
        <div class="p-3 font-thin">
         <h3 class="font-semibold" >{{ offerItem._name }}</h3>
         <p class="px-3 py-2 text-justify">
            {{offerItem._genre}}
         </p>
        <div class="py-4">
         <YoutubeButton :href="offerItem._mediaLink">Link</YoutubeButton>
   
   
         <router-link to="/">
         </router-link>
        </div>
        </div>
   
      </div>

    </div>
</template>



<script setup>

import { computed, onMounted, ref } from 'vue';
import store from '../store';
import axiosClient from '../axiosClient';
import YoutubeButton from '../components/YoutubeButton.vue';


//hard code result
//const meals = computed(() => store.state.meals)  //callings meals from store/state.js
//const letters="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

//search for meals
//const ingrediants = ref([])
const offerItems = ref([]);

//api call
onMounted(async () => {
    const response= await axiosClient.get('/get/all/book')
    console.log(response.data)
    offerItems.value =response.data
}

)

</script>

