<template>
   <div class="bg-orange-50 flex flex-col p-8 pb-0">
      <div class="flex flex-col items-center p-6 max-w-lg mx-auto">
    <h2 class="text-4xl font-bold font-serif italic text-amber-900 mt-20 mb-10">Contact Us</h2>
    <form @submit.prevent="submitForm" class="w-full space-y-4">
      <input v-model="formData.name" type="text" placeholder="Your Name" class="w-full p-2 border rounded" required />
      <input v-model="formData.mobile" type="text" placeholder="Your Mobile No." class="w-full p-2 border rounded" required />
      <input v-model="formData.email" type="email" placeholder="Your Email" class="w-full p-2 border rounded" required />
      <textarea v-model="formData.message" placeholder="Your Message" class="w-full p-2 border rounded" required></textarea>
      <button type="submit" class="w-full bg-amber-950 text-white py-2 rounded hover:bg-orange-700">Send</button>
    </form>
  </div>
  <p v-if="successMessage" class="mt-4 text-center text-green-600">{{ successMessage }}</p>
      <!-- Footer Section -->
      <div class="mt-8 text-center border-t pt-4 w-full">
      <img src="/A&Spng.png" alt="Company Logo" class="mx-auto w-24 mb-2" />
      <p class="font-semibold">A&S Limited</p>
      <p>123 Banani, Dhaka, Bangladesh</p>
      <p>Phone: +880 1777 658741</p>
    </div>
   </div>
        <!-- Copyright Section -->
        <div class="mt-4 mb-32 w-full h-full text-center border-t border-zinc-300 pt-4 pb-5 text-zinc-300 bg-amber-950 p-4">
      <p>©2025 A&S Group Limited. All Rights Reserved | <a href="#" class="text-zinc-300 hover:underline">Disclaimer</a></p>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const formData = ref({
  name: '',
  mobile: '',
  email: '',
  message: ''
});
const successMessage = ref('');

const submitForm = async () => {
  console.log("Form Data before sending:", formData.value); // Debugging
  await store.dispatch('submitForm', formData.value);
  successMessage.value = "Your message has been sent successfully!";
  formData.value = { name: '',  mobile: '', email: '', message: '' };
  setTimeout(() => {
    successMessage.value = "";
  }, 3000);
};
</script>