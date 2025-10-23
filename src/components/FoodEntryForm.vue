<template>
  <div class="card p-4 shadow-sm border-0 mb-4">
    <h4 class="mb-4 text-success">Log New Food Entry</h4>
    <form @submit.prevent="submitEntry" class="row g-3">
      <div class="col-12">
        <label for="name" class="form-label">Food Item</label>
        <input type="text" class="form-control" v-model="newEntry.name" required>
        <button type="button" @click="fetchMacros" class="btn btn-sm btn-outline-secondary mt-2 w-100">
          Search Macros (API Demo)
        </button>
      </div>

      <div class="col-md-3">
        <label for="calories" class="form-label">Calories</label>
        <input type="number" class="form-control" v-model.number="newEntry.calories" required min="0">
      </div>
      <div class="col-md-3">
        <label for="protein" class="form-label">Protein (g)</label>
        <input type="number" class="form-control" v-model.number="newEntry.protein" required min="0">
      </div>
      <div class="col-md-3">
        <label for="carbs" class="form-label">Carbs (g)</label>
        <input type="number" class="form-control" v-model.number="newEntry.carbs" required min="0">
      </div>
      <div class="col-md-3">
        <label for="fat" class="form-label">Fat (g)</label>
        <input type="number" class="form-control" v-model.number="newEntry.fat" required min="0">
      </div>

      <div class="col-12 pt-3">
        <button type="submit" class="btn btn-success btn-lg w-100 shadow-sm">Add to Log</button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, defineEmits } from 'vue';

const emit = defineEmits(['add-entry']);

const newEntry = ref({
  name: '',
  calories: null,
  protein: null,
  carbs: null,
  fat: null
});

const submitEntry = () => {
  emit('add-entry', { ...newEntry.value });
  newEntry.value = { name: '', calories: null, protein: null, carbs: null, fat: null };
};

// --- Fetching From an API (Placeholder Demo) ---
const fetchMacros = async () => {
    if (!newEntry.value.name) {
        alert("Please enter a food name before searching.");
        return;
    }

    console.log(`Searching API for: ${newEntry.value.name}`);
    await new Promise(resolve => setTimeout(resolve, 800));

    if (newEntry.value.name.toLowerCase().includes('chicken')) {
        newEntry.value.calories = 165;
        newEntry.value.protein = 31;
        newEntry.value.carbs = 0;
        newEntry.value.fat = 3.6;
        alert("Found data for Chicken Breast!");
    } else if (newEntry.value.name.toLowerCase().includes('apple')) {
        newEntry.value.calories = 95;
        newEntry.value.protein = 0.5;
        newEntry.value.carbs = 25;
        newEntry.value.fat = 0.3;
        alert("Found data for Apple!");
    } else {
        alert("API search failed. Please enter manually.");
    }
};
</script>
