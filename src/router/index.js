import { hydrateOnMediaQuery } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue';
import OffersByItem from '../views/OffersByItem.vue';
import DefaultLayout from '../components/DefaultLayout.vue';
import DefaultLayoutAdmin from '../components/DefaultLayoutAdmin.vue';
import MealDetails from '../views/MealDetails.vue';
import SelectByCategory from '../views/SelectByCategory.vue';
import RestaurantListDetails from '../views/RestaurantListDetails.vue';
import ContactDetails from '../views/ContactDetails.vue';

const routes =[
    {
        path: '/',
        component: DefaultLayout ,
        children: [
            {
                path: '/',
                name: 'home',
                component: Home 
            },
            {
                path: '/by-category/:category?',
                name: 'byCategory',
                component: SelectByCategory 
            },
            {
                path: '/item/:item?',
                name: 'byItem',
                component: OffersByItem 
            },
            {
                path: '/meal/:id?',
                name: 'mealDetails',
                component: MealDetails
            },
            {
                path: '/by-letter/:letter?',
                name: 'byLetter',

            },
            {
                path: '/restaurant/:resId?',
                name: 'byRestaurant',
                component: RestaurantListDetails
            },
            {
                path: '/contact/:con?',
                name: 'contactUs',
                component: ContactDetails
            },



        ]
    },
    {
        path: '/admin',
        component: DefaultLayoutAdmin ,
    }
   
];

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router;