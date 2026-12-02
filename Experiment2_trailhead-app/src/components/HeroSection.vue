<script setup>
import hero from '../assets/hero.svg'
</script>

<template>
  <section class="hero">
    <div class="hero-text">
      <h1>Trailhead Hiking Club</h1>
      <p>
        We're a student-run club for anyone who wants to get out of the library and onto a trail
        &mdash; no experience needed, just good shoes and some curiosity.
      </p>
      <a href="#contact" class="btn">Join the next hike</a>
    </div>
    <img :src="hero" alt="Illustration of green hills and a trail at sunrise" class="hero-img" />
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: center;
  max-width: 1100px;
  margin: 2.5rem auto;
  padding: 0 2rem;
}

.hero-text h1 {
  font-size: 2.4rem;
  margin-bottom: 0.75rem;
  color: var(--color-forest);
}

.hero-text p {
  margin-bottom: 1.5rem;
  color: var(--color-text);
}

.hero-img {
  width: 100%;
  border-radius: 0.75rem;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
}

.btn {
  display: inline-block;
  background: var(--color-sun);
  color: #2b2117;
  padding: 0.7rem 1.5rem;
  border-radius: 0.5rem;
  text-decoration: none;
  font-weight: 600;
  transition: transform 0.2s ease;
}

.btn:hover {
  transform: translateY(-2px);
}

@media (max-width: 700px) {
  .hero {
    grid-template-columns: 1fr;
  }
}
</style>
