<template>
  <div class="container my-5 p-4 bg-white shadow-lg rounded-3">
    <header class="text-center mb-5 border-bottom pb-3">
      <h1 class="display-5 text-success fw-bold">Daily Macro Tracker 🥗</h1>
      <nav class="mt-3">
        <router-link :to="{ name: 'tracker' }" class="btn btn-outline-success mx-2">Tracker</router-link>
        <router-link :to="{ name: 'goals' }" class="btn btn-outline-info mx-2">Set Goals</router-link>
      </nav>
    </header>

    <router-view
      :food-log="foodLog"
      :goals="goals"
      @add-entry="addEntry"
      @delete-entry="deleteEntry"
      @update-goals="updateGoals"
    />

    <footer class="mt-5 text-center text-muted small pt-3 border-top">
      Built with Vue 3 and Local Storage
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';

const foodLog = ref([]);
const goals = ref({ calories: 2000, protein: 100 });

const LOG_KEY = 'macro-tracker-log';
const GOALS_KEY = 'macro-tracker-goals';

// --- Local Storage (Read) ---
const loadState = () => {
  const storedLog = localStorage.getItem(LOG_KEY);
  if (storedLog) {
    foodLog.value = JSON.parse(storedLog);
  }
  const storedGoals = localStorage.getItem(GOALS_KEY);
  if (storedGoals) {
    goals.value = JSON.parse(storedGoals);
  }
};

// --- Local Storage (Write/Update) ---
watch(foodLog, (newLog) => {
  localStorage.setItem(LOG_KEY, JSON.stringify(newLog));
}, { deep: true });

watch(goals, (newGoals) => {
  localStorage.setItem(GOALS_KEY, JSON.stringify(newGoals));
}, { deep: true });

onMounted(loadState);

// --- CRUD Operations ---
const addEntry = (entry) => {
  entry.id = Date.now();
  entry.calories = Number(entry.calories) || 0;
  entry.protein = Number(entry.protein) || 0;
  entry.carbs = Number(entry.carbs) || 0;
  entry.fat = Number(entry.fat) || 0;
  foodLog.value.push(entry);
};

const deleteEntry = (entryId) => {
  foodLog.value = foodLog.value.filter(e => e.id !== entryId);
};

const updateGoals = (newGoals) => {
    goals.value.calories = Number(newGoals.calories) || 2000;
    goals.value.protein = Number(newGoals.protein) || 100;
};
</script>
