import state from "./state"

export function setSearchByLocation(state, meals)
{
    state.searchedMeals=meals
}

export function setSearchByItem(state, meals)
{
      state.mealsByItem=meals
}

export function setSearchByLetter(state, meals)
{
      state.mealsByLetter=meals
}

export function setSearchByRestaurant(state, meals)
{
      state.mealsByRestautant=meals
}

export function  updateFormData(state, payload) {
      state.formData = { ...state.formData, ...payload }
    }
    export function  clearFormData(state) {
      state.formData = { name: '', mobile: '', email: '', message: '' }
    }