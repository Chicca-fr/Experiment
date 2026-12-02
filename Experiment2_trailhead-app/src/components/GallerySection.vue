<script setup>
import trail1 from '../assets/trail1.svg'
import trail2 from '../assets/trail2.svg'
import trail3 from '../assets/trail3.svg'

const photos = [
  { src: trail1, alt: 'Lakeside view with green hills reflected in the water' },
  { src: trail2, alt: 'Sunset over a ridge seen from camp' },
  { src: trail3, alt: 'Dense pine forest along a valley trail' },
]
</script>

<template>
  <section id="gallery" class="gallery">
    <h2>From Recent Hikes</h2>
    <div class="gallery-grid">
      <img v-for="(photo, i) in photos" :key="i" :src="photo.src" :alt="photo.alt" />
    </div>
  </section>
</template>

<style scoped>
.gallery {
  max-width: 1000px;
  margin: 3rem auto;
  padding: 0 2rem;
}

.gallery h2 {
  color: var(--color-forest);
  text-align: center;
  margin-bottom: 1.5rem;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.gallery-grid img {
  width: 100%;
  border-radius: 0.6rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.gallery-grid img:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.15);
}

@media (max-width: 700px) {
  .gallery-grid {
    grid-template-columns: 1fr;
  }
}
</style>
