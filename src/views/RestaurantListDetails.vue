<template>
    <div class="bg-orange-50 flex flex-col p-8 pb-0">
      <div>
          <input type="text" v-model="keyword2" class="flex justify-center gap-1 mt-2 rounded border-2 border-gray-200 w-full" 
               placeholder="Search for Restaurant" 
               @change="searchByRestaurant"/>
       </div>
    </div>
 
    <div class="bg-orange-50 grid grid-cols-1 md: grid-cols-5 gap-6 p-8">
      <div v-for="offerItem of offerItems" :key="offerItem.id" class="bg-white shadow rounded-xl" >
        <router-link :to="{name: 'mealDetails', params: {id: offerItem.id}}">
         <img :src="offerItem._image" :alt="_name" class="rounded-t-xl w-full h-29 object-cover">
        </router-link>
        <div class="p-3 font-thin">
         <h3 class="font-semibold" >{{ offerItem._name }}</h3>
         <p class="px-3 py-2 text-justify">
            {{offerItem._description}}
         </p>
        <div class="py-4">
         <YoutubeButton :href="offerItem._mediaLink">YouTube</YoutubeButton>
   
   
         <router-link to="/">
         </router-link>
        </div>
        </div>
   
      </div>
      
    </div>
   </template>
   
   <script setup>
   import axios from 'axios';
   import { computed, onMounted, ref } from 'vue';
   import axiosClient from '../axiosClient';
   import store from '../store';
   import { useRoute } from 'vue-router';
   import YoutubeButton from '../components/YoutubeButton.vue';

   const keyword2= ref('');
   const offerItems =computed(() => store.state.mealsByRestautant)
   const route = useRoute();
   



   function searchByRestaurant() {
   
      store.dispatch('searchByRestaurant', keyword2.value)
   
   } 

   onMounted(() => {
    keyword2.value = route.params.resId
    console.log('Location from route params:', keyword2.value);  // Debugging location from route
      if(keyword2.value){
        searchByRestaurant()
      }
   })
 
   </script>