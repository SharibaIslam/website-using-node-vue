<template>
  <div class="max-w-6xl mx-auto p-6">
    <h2 class="text-2xl font-bold text-center mb-6">Select a Category</h2>

    <!-- Category Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 mb-8">
      <div
        v-for="(category, index) in categories"
        :key="index"
        class="relative group bg-orange-100 border shadow-md rounded-xl p-8 text-center transition hover:shadow-lg"
      >
        <img :src="category.icon" :alt="category.name" class="mx-auto w-16 h-16 mb-4" />
        <h3 class="text-lg font-semibold mb-2">{{ category.name }}</h3>
        <p class="text-sm text-gray-500">{{ category.description }}</p>

        <!-- Hover Select Button -->
        <button
          class="absolute inset-0 bg-blue-600 bg-opacity-80 text-white font-medium rounded-2xl opacity-0 group-hover:opacity-100 transition flex items-center justify-center"
          @click="selectCategory(category.name)"
        >
          Select
        </button>
      </div>
    </div>

    <!-- Success/Error Message -->
    <p v-if="message" class="text-green-600 text-center mb-4">{{ message }}</p>

    <!-- API Response Results -->
    <div v-if="selectedCategoryData" class="bg-orange-50 grid grid-cols-1 md:grid-cols-4 gap-5 p-4">
      <div
        v-for="offerItem in selectedCategoryData"
        :key="offerItem.id"
        class="bg-white shadow rounded-xl"
      >
        <router-link :to="{ name: 'mealDetails', params: { id: offerItem.id } }">
          <img
            :src="offerItem._image"
            :alt="offerItem._name"
            class="rounded-t-xl w-full h-29 object-cover"
          />
        </router-link>

        <div class="p-3 font-thin">
          <h3 class="font-semibold">{{ offerItem._name }}</h3>
          <p class="px-3 py-2 text-justify">{{ offerItem._genre }}</p>

          <div class="py-4">
            <YoutubeButton :href="offerItem._mediaLink">Link</YoutubeButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import axios from 'axios';
import axiosClient from '../axiosClient';
import { ref } from 'vue';

const message = ref('');
const selectedCategoryData = ref(null); 

const categories = [
  {
    name: 'Mystery',
    description: 'Suspense all the way',
    icon: 'http://10.9.0.77:8777/static-doc/offer_pic/mystery.png'
  },
  {
    name: 'Thriller',
    description: 'Case to Resolve',
    icon: 'http://10.9.0.77:8777/static-doc/offer_pic/Thriller.jpeg'
  },
  {
    name: 'Horror',
    description: 'Get out of Fear',
    icon: 'http://10.9.0.77:8777/static-doc/offer_pic/Horror.jpeg'
  },
  {
    name: 'Science Fiction',
    description: 'Technology all the way',
    icon: 'http://10.9.0.77:8777/static-doc/offer_pic/SFpng.png'
  },
  {
    name: 'Crime',
    description: 'Murder Reveal',
    icon: 'http://10.9.0.77:8777/static-doc/offer_pic/crime.png'
  },
  {
    name: 'Comic',
    description: 'Fun for all ages',
    icon: 'http://10.9.0.77:8777/static-doc/offer_pic/comic.png'
  },
  {
    name: 'Romantic',
    description: 'Romance all the way',
    icon: 'http://10.9.0.77:8777/static-doc/offer_pic/romantic.jpeg'
  }
];

const selectCategory = async (categoryName) => {

  try {
    const response = await axiosClient.get(`/get/by/category?category=${categoryName}`, {
      headers: {
      'Authorization': `Basic dHVzaTp1c2VyMVBhc3M=`,
      'Content-Type': 'application/json'
      },
      withCredentials: true
    });

    console.log("✅ API response:", response.data); // Add this

    if (response.status === 200) {
      console.log("API response:", response.data);
      selectedCategoryData.value = response.data.books || response.data;
      message.value = `Showing results for: ${categoryName}`;
    }
  } catch (error) {
    console.error("❌ Full error:", error);
  if (error.response) {
    console.error("🔧 Backend responded with:", error.response.status, error.response.data);
  } else if (error.request) {
    console.error("⚠️ No response received. Request was sent:", error.request);
  } else {
    console.error("🔒 Error setting up request:", error.message);
  }

  message.value = "Failed to select category. Please try again.";
  }
};
</script>
