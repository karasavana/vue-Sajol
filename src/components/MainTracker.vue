<template>
  <div class="row g-4">

    <div class="col-lg-12">
      <FoodEntryForm @add-entry="emit('add-entry', $event)" />
    </div>

    <div class="col-lg-4">
      <div class="card p-4 shadow-sm border-0">
        <h4 class="mb-4 text-info border-bottom pb-2">Daily Summary</h4>

        <div class="mb-4">
            <h5 class="text-secondary">Goals:</h5>
            <div class="d-flex justify-content-between fw-semibold small">
                <span class="text-danger">Calorie Goal: {{ goals.calories }} kcal</span>
                <span class="text-primary">Protein Goal: {{ goals.protein }} g</span>
            </div>
        </div>

        <div :class="{
            'p-3 rounded-3 mb-3 border border-3': true,
            'bg-danger-subtle border-danger': totalCalories > goals.calories,
            'bg-success-subtle border-success': totalCalories <= goals.calories
        }">
            <h5 class="text-dark fw-bold">Calories Logged:</h5>
            <h2 :class="{'fw-bolder': true, 'text-danger': totalCalories > goals.calories, 'text-success': totalCalories <= goals.calories}">
                {{ totalCalories }} / {{ goals.calories }} kcal
            </h2>
            <small v-if="totalCalories > goals.calories" class="text-danger">Goal exceeded!</small>
        </div>

        <h5 class="mt-3 text-secondary border-bottom pb-2">Total Macros:</h5>
        <ul class="list-group list-group-flush small">
          <li class="list-group-item d-flex justify-content-between">
            <span class="fw-semibold">Protein:</span>
            <span :class="{'fw-bold': true, 'text-primary': true, 'text-danger': totalProtein < goals.protein}">
                {{ totalProtein }} g
            </span>
          </li>
          <li class="list-group-item d-flex justify-content-between">
            <span class="fw-semibold">Carbs:</span>
            <span class="fw-bold text-dark">{{ totalCarbs }} g</span>
          </li>
          <li class="list-group-item d-flex justify-content-between">
            <span class="fw-semibold">Fat:</span>
            <span class="fw-bold text-dark">{{ totalFat }} g</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="col-lg-8">
      <div class="card p-4 shadow-sm border-0">
        <h4 class="mb-4 text-primary border-bottom pb-2">Food Log ({{ foodLog.length }} Entries)</h4>

        <div v-if="foodLog.length === 0" class="alert alert-secondary">
          Log your first meal above!
        </div>

        <ul class="list-group list-group-flush">
          <li v-for="entry in foodLog" :key="entry.id"
              class="list-group-item d-flex justify-content-between align-items-center shadow-sm mb-2 rounded p-3 bg-light">

            <div class="fw-semibold">
              <span class="text-primary">{{ entry.name }}</span>
              <div class="small text-muted mt-1">
                <span class="me-3">{{ entry.calories }} kcal</span>
                <span class="me-3">P: {{ entry.protein }}g</span>
                <span class="me-3">C: {{ entry.carbs }}g</span>
                <span>F: {{ entry.fat }}g</span>
              </div>
            </div>

            <div>
              <button @click="emit('delete-entry', entry.id)" class="btn btn-sm btn-outline-danger">
                Delete
              </button>
            </div>
          </li>
        </ul>
      </div>
    </div>

  </div>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue';
import FoodEntryForm from './FoodEntryForm.vue';

const props = defineProps(['foodLog', 'goals']);
const emit = defineEmits(['add-entry', 'delete-entry']); // Already correct

// Computed properties for the summary calculations
const totalCalories = computed(() =>
  props.foodLog.reduce((sum, entry) => sum + entry.calories, 0)
);

const totalProtein = computed(() =>
  props.foodLog.reduce((sum, entry) => sum + entry.protein, 0)
);

const totalCarbs = computed(() =>
  props.foodLog.reduce((sum, entry) => sum + entry.carbs, 0)
);

const totalFat = computed(() =>
  props.foodLog.reduce((sum, entry) => sum + entry.fat, 0)
);
</script>
