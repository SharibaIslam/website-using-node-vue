import axios from "axios";
import axiosClient from "../axiosClient";

export function searchByLocation({commit}, keyword){
     axiosClient.get(`get/by/location?loc=${keyword}`, {
            headers: {
              'Authorization': `Basic dHVzaTp1c2VyMVBhc3M=`,
              'Content-Type': 'application/json'
            },
          }
    )
    .then(({data}) => {
        debugger;
        commit('setSearchByLocation', data.offers);
    }
    )
}


export function searchByItem({commit}, item2){
    axiosClient.get(`get/by/items?items=${item2}`,
        {
            headers: {
              'Authorization': `Basic dHVzaTp1c2VyMVBhc3M=`,
              'Content-Type': 'application/json'
            },
          }   
    )
    .then(({data}) => {
        debugger;
        commit('setSearchByItem', data.offers)
    }
    )
}

export function searchByRestaurant({commit}, item3){

    axiosClient.get(`get/by/restaurant?name=${item3}`,
        {
            headers: {
              'Authorization': `Basic dHVzaTp1c2VyMVBhc3M=`,
              'Content-Type': 'application/json'
            },
          }   
    )
    .then(({data}) => {
        debugger;
        commit('setSearchByRestaurant', data.offers)
    }
    )
}

export function submitForm({ commit }, formData ) {
  try {
    const response =axiosClient.post(`api/v1/contact/us/comment`, formData, {
      headers: {
        'Authorization': `Basic dHVzaTp1c2VyMVBhc3M=`,
        'Content-Type': 'application/json'
      }
    });

    if (response.status === 200) {
      commit('setSuccessMessage', "Your message has been sent successfully!");
    }
  } catch (error) {
    console.error("Submission error:", error);
  }
  }

