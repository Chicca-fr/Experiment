<template>
  <section id="about" class="about">
    <h2>About the Club</h2>
    <p>
      Trailhead started in 2022 with four students and one borrowed tent. Today we run a hike
      almost every weekend of the semester, open to complete beginners and seasoned hikers alike.
      Every trip has a rated difficulty so you know what you are signing up for.
    </p>
    <div class="stats">
      <div class="stat">
        <strong>40+</strong>
        <span>active members</span>
      </div>
      <div class="stat">
        <strong>18</strong>
        <span>hikes last year</span>
      </div>
      <div class="stat">
        <strong>3</strong>
        <span>difficulty levels</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  max-width: 800px;
  margin: 3rem auto;
  padding: 0 2rem;
  text-align: center;
}

.about h2 {
  color: var(--color-forest);
  margin-bottom: 1rem;
}

.stats {
  display: flex;
  justify-content: center;
  gap: 2.5rem;
  margin-top: 2rem;
  flex-wrap: wrap;
}

.stat {
  display: flex;
  flex-direction: column;
}

.stat strong {
  font-size: 1.8rem;
  color: var(--color-forest);
}

.stat span {
  color: #5c5245;
  font-size: 0.9rem;
}
</style>
