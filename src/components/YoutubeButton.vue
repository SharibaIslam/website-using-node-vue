<template>
      <a :href="href" target="_blank" class="text-center bg-red-400 hover:text-white hover:bg-red-600 px-3 py-2 rounded border-2 border-transparent border-red-700 text-white transition-colors font-normal">
        <slot></slot>
    </a>

</template>

<script setup>
const props = defineProps({
    href: String
})

</script>