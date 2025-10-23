<template>
  <div class="card p-4 shadow-sm">
    <h2 class="text-info mb-4">Set Your Daily Goals</h2>
    <form @submit.prevent="saveGoals">
      <div class="mb-3">
        <label for="calories" class="form-label fw-semibold">Calorie Goal</label>
        <input type="number" class="form-control" v-model.number="localGoals.calories" required min="1000">
        <div class="form-text">Your maximum allowed calories per day.</div>
      </div>
      <div class="mb-3">
        <label for="protein" class="form-label fw-semibold">Protein Goal (g)</label>
        <input type="number" class="form-control" v-model.number="localGoals.protein" required min="10">
        <div class="form-text">Your minimum required protein in grams.</div>
      </div>
      <button type="submit" class="btn btn-info shadow-sm">Save Goals</button>
    </form>
    <div v-if="success" class="alert alert-success mt-3">Goals saved successfully!</div>
  </div>
</template>

<script setup>
import { ref, defineProps, defineEmits, watchEffect } from 'vue';

const props = defineProps(['goals']);
const emit = defineEmits(['update-goals']);

const localGoals = ref({ calories: 2000, protein: 100 });
const success = ref(false);

// Ensure the form updates if parent goals change (e.g., first load)
watchEffect(() => {
    localGoals.value = { ...props.goals };
});

const saveGoals = () => {
  emit('update-goals', localGoals.value);
  success.value = true;
  setTimeout(() => success.value = false, 2000);
};
</script>
