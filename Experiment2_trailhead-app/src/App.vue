<script setup>
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import HikesSection from './components/HikesSection.vue'
import GallerySection from './components/GallerySection.vue'
import ContactSection from './components/ContactSection.vue'
</script>

<template>
  <div class="page">
    <header class="site-header">
      <div class="brand">
        <img src="./assets/favicon.svg" alt="Trailhead logo" class="brand-logo" />
        <span>Trailhead Hiking Club</span>
      </div>
      <nav class="nav">
        <a href="#about">About</a>
        <a href="#hikes">Upcoming Hikes</a>
        <a href="#gallery">Gallery</a>
        <a href="#contact">Join Us</a>
      </nav>
    </header>

    <main>
      <HeroSection />
      <AboutSection />
      <HikesSection />
      <GallerySection />
      <ContactSection />
    </main>

    <footer class="site-footer">
      <p>&copy; 2026 Trailhead Hiking Club &mdash; a student-run outdoors club.</p>
    </footer>
  </div>
</template>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.site-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 1rem 2rem;
  background: var(--color-forest);
  color: var(--color-cream);
  position: sticky;
  top: 0;
  z-index: 10;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 700;
  font-size: 1.2rem;
}

.brand-logo {
  width: 2rem;
  height: 2rem;
}

.nav {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.nav a {
  color: var(--color-cream);
  text-decoration: none;
  border-bottom: 2px solid transparent;
  transition: border-color 0.2s ease, opacity 0.2s ease;
}

.nav a:hover {
  border-color: var(--color-sun);
}

.site-footer {
  margin-top: auto;
  background: var(--color-forest);
  color: var(--color-cream);
  text-align: center;
  padding: 1.25rem;
  font-size: 0.9rem;
}
</style>
