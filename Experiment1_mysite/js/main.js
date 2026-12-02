// main.js -- shared behaviour for all three pages of the Luna Books site.
// Loaded with `defer`, so the DOM is already parsed when this file runs.

// ---------- Back-to-top button (present in the footer of every page) ----------
const backToTopBtn = document.querySelector('#back-to-top');

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---------- Reading wishlist (home page only) ----------
// Keeps the data in an array of objects, builds the DOM nodes in a loop,
// and adds a new item whenever the form is submitted.
const wishlistForm = document.querySelector('#wishlist-form');
const wishlistList = document.querySelector('#wishlist-list');

if (wishlistForm && wishlistList) {
  // The "model": a plain array of objects, independent of the DOM.
  const wishlist = [
    { title: 'Letters from the Orchard', added: 'sample' },
    { title: 'A Short History of Rain', added: 'sample' },
  ];

  function renderWishlist() {
    // Clear and rebuild the list every time the array changes.
    wishlistList.innerHTML = '';
    wishlist.forEach((item, index) => {
      const li = document.createElement('li');
      li.textContent = item.title;

      const removeBtn = document.createElement('button');
      removeBtn.textContent = 'Remove';
      removeBtn.type = 'button';
      removeBtn.className = 'btn btn-small btn-secondary';
      removeBtn.style.marginLeft = '0.75rem';
      removeBtn.addEventListener('click', () => {
        wishlist.splice(index, 1);
        renderWishlist();
      });

      li.appendChild(removeBtn);
      wishlistList.appendChild(li);
    });
  }

  wishlistForm.addEventListener('submit', (event) => {
    event.preventDefault(); // this page keeps the list client-side only
    const input = document.querySelector('#wishlist-input');
    const title = input.value.trim();
    if (title.length === 0) return;

    wishlist.push({ title, added: 'you' });
    input.value = '';
    renderWishlist();
  });

  renderWishlist();
}
