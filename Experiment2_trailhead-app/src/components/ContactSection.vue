<template>
  <section id="contact" class="contact">
    <h2>Join Us</h2>
    <p>No sign-up form needed &mdash; just show up, or reach out first if you have questions.</p>
    <div class="info-grid">
      <div class="info-card">
        <h3>Meets</h3>
        <p>Every other Saturday, 8:00 AM<br />Student Union, East Entrance</p>
      </div>
      <div class="info-card">
        <h3>Bring</h3>
        <p>Water, closed-toe shoes,<br />a light snack</p>
      </div>
      <div class="info-card">
        <h3>Contact</h3>
        <p>trailhead.club@example.edu<br />@trailhead_club</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  max-width: 1100px;
  margin: 3rem auto 0;
  padding: 2.5rem 2rem 3rem;
  text-align: center;
  background: #e4ece0;
  border-radius: 1rem;
}

.contact h2 {
  color: var(--color-forest);
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  margin-top: 1.5rem;
}

.info-card {
  background: #fff;
  border: 1px solid #e3ddcd;
  border-radius: 0.6rem;
  padding: 1.25rem;
}

.info-card h3 {
  margin: 0 0 0.5rem;
  color: var(--color-forest);
}

.info-card p {
  margin: 0;
  color: #5c5245;
  font-size: 0.9rem;
}

@media (max-width: 700px) {
  .info-grid {
    grid-template-columns: 1fr;
  }
}
</style>
