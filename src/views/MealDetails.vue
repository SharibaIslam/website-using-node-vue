<template>
<div class="max-w-[800px] mx-auto p-8">
   <h1 class="text-5xl font-bold mb-5 text-center text-amber-900">{{ meal._name}}</h1>
   <div class="w-full h-64">
      <img :src="meal._image" :alt="meal.s=_name" class="w-full h-full object-cover">
   </div>
    
   <div class="=grid grid-cols-1 sm:grid-cols-3 text-lg py-2">
      <div class="mt-2 mb-2">
         <strong class="font-bold text-xl text-amber-900">Category:</strong> {{ meal._genre }}
      </div>
      <div class="mt-2 mb-2">
         <strong class="font-bold text-xl text-amber-900">Summary In Bangla:</strong> {{ meal._summary_ban }}
      </div>
      <div class="text-justify mt-2 mb-2 text-amber-900">
         <strong class="font-bold my-3 text-xl text-justify">Summary In English:</strong> {{ meal._summary_eng }}
      </div>
 
   
</div>
   <div class="mt-4 ">
      <YoutubeButton :href="meal._mediaLink">Go to Link</YoutubeButton>
      <a :href="meal._map" target="_blank" class="text-center bg-slate-200 hover:text-slate-200 hover:bg-slate-500 px-3 py-2 rounded border-2 border-transparent border-slate-200 transition-colors font-normal text-amber-900">
         Location
      </a>
   </div>

 </div>
</template>

<script setup>
import axios from 'axios';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import axiosClient from '../axiosClient';
import { data } from 'autoprefixer';
import YoutubeButton from '../components/YoutubeButton.vue';

 const route = useRoute();
const meal = ref({})

onMounted(() =>{

   axiosClient.get(`/get/books/by/id?id=${route.params.id}`)
   .then(({data}) => {
      debugger;
      // print [0] no index if multiple array exist
      meal.value=data.books[0] || {}

   }
)

}
)

</script>