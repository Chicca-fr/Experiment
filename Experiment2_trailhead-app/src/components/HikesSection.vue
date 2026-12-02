<script setup>
import { ref, computed } from 'vue'

const hikes = ref([
  {
    name: 'Riverside Ridge Loop',
    date: 'Sat, Dec 5',
    distance: '6 km',
    difficulty: 'Easy',
  },
  {
    name: 'Pine Valley Overlook',
    date: 'Sat, Dec 12',
    distance: '11 km',
    difficulty: 'Moderate',
  },
  {
    name: 'Stonepeak Summit',
    date: 'Sun, Dec 20',
    distance: '15 km',
    difficulty: 'Challenging',
  },
])

// Follow-up prompt 2: let visitors filter the list by difficulty.
// This is the reactive piece of the page -- activeFilter drives a
// computed property, so the list re-renders whenever it changes.
const filters = ['All', 'Easy', 'Moderate', 'Challenging']
const activeFilter = ref('All')

const visibleHikes = computed(() => {
  if (activeFilter.value === 'All') return hikes.value
  return hikes.value.filter((h) => h.difficulty === activeFilter.value)
})

function difficultyClass(level) {
  return 'tag tag-' + level.toLowerCase()
}
</script>

<template>
  <section id="hikes" class="hikes">
    <h2>Upcoming Hikes</h2>

    <div class="filters" role="group" aria-label="Filter hikes by difficulty">
      <button
        v-for="f in filters"
        :key="f"
        :class="['filter-btn', { active: activeFilter === f }]"
        @click="activeFilter = f"
      >
        {{ f }}
      </button>
    </div>

    <ul class="hike-list">
      <li v-for="hike in visibleHikes" :key="hike.name" class="hike-card">
        <div class="hike-main">
          <h3>{{ hike.name }}</h3>
          <p>{{ hike.date }} &middot; {{ hike.distance }}</p>
        </div>
        <span :class="difficultyClass(hike.difficulty)">{{ hike.difficulty }}</span>
      </li>
      <li v-if="visibleHikes.length === 0" class="empty">
        No {{ activeFilter.toLowerCase() }} hikes scheduled right now &mdash; check back soon.
      </li>
    </ul>
  </section>
</template>

<style scoped>
.hikes {
  max-width: 800px;
  margin: 3rem auto;
  padding: 0 2rem;
}

.hikes h2 {
  color: var(--color-forest);
  text-align: center;
  margin-bottom: 1.5rem;
}

.filters {
  display: flex;
  justify-content: center;
  gap: 0.6rem;
  margin-bottom: 1.25rem;
  flex-wrap: wrap;
}

.filter-btn {
  border: 1px solid #c9c0a9;
  background: #fff;
  color: var(--color-text);
  padding: 0.4rem 1rem;
  border-radius: 999px;
  font: inherit;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.filter-btn.active {
  background: var(--color-forest);
  border-color: var(--color-forest);
  color: #fff;
}

.hike-list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.empty {
  text-align: center;
  color: #5c5245;
  padding: 1.5rem;
}

.hike-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  background: #fff;
  border: 1px solid #e3ddcd;
  border-radius: 0.6rem;
  padding: 1rem 1.25rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.hike-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.08);
}

.hike-main h3 {
  margin: 0 0 0.25rem;
  color: var(--color-text);
}

.hike-main p {
  margin: 0;
  color: #5c5245;
  font-size: 0.9rem;
}

.tag {
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  white-space: nowrap;
}

.tag-easy {
  background: #dcefdf;
  color: #2f6b3a;
}

.tag-moderate {
  background: #fbead0;
  color: #96601a;
}

.tag-challenging {
  background: #f6dcdc;
  color: #a1392f;
}
</style>
