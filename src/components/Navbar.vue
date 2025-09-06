<template>
            <header class="bg-amber-950 shadow h-16 flex justify-between items-stretch">
            <router-link :to="{name: 'home'}" class="inline-flex items-center px-5 h-full transition-colors hover:bg-amber-800 font-serif font-bold text-white">
                Home
            </router-link>
            <div class="flex items-center gap-1">
                <router-link :to="{name: 'byCategory'}" class="inline-flex items-center px-2 h-full transition-colors hover:bg-yellow-800 font-serif font-bold text-white">
                    Select By Category
                </router-link>
                <router-link :to="{name: 'byItem'}" class="inline-flex items-center px-2 h-full transition-colors hover:bg-yellow-800 font-serif font-bold text-white">
                    Offers by Item
                </router-link>
                <router-link :to="{name: 'byRestaurant'}" class="inline-flex items-center px-2 h-full transition-colors hover:bg-yellow-800 font-serif font-bold text-white">
                    Offers by Restaurant
                </router-link>
                <router-link :to="{name: 'contactUs'}" class="inline-flex items-center px-2 h-full transition-colors hover:bg-yellow-800 font-serif font-bold text-white">
                    Contact Us
                </router-link>

            </div>

        </header>
</template>