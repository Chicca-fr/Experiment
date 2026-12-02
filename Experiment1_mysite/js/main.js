// =====================================================================
// main.js - shared behaviour for the three pages of the Trailhead site.
// Loaded with `defer` (see index.html), so the DOM is parsed before this
// runs. Every block below checks that its element exists, because the
// same file is attached to pages that do not all contain the same markup.
// =====================================================================

// ---------------------------------------------------------------------
// 1. Step 10.2 - select elements and change them.
//    querySelectorAll returns a static NodeList; we loop over it and add
//    the .is-current class to the link that matches the current file, so
//    the navigation marks the page you are on without any server help.
// ---------------------------------------------------------------------
const navLinks = document.querySelectorAll('.nav-link');
const currentPage = window.location.pathname.split('/').pop() || 'index.html';

navLinks.forEach((link) => {
  const target = link.getAttribute('href');
  if (!target) return;

  // Compare only the file part, so "table.html" matches "/table.html".
  const filePart = target.split('#')[0];
  if (filePart === currentPage) {
    link.classList.add('is-current');
  } else if (filePart !== currentPage) {
    link.classList.remove('is-current');
  }
});

// ---------------------------------------------------------------------
// 2. Step 10.3 - keep one part of the page in an array of objects, build
//    the DOM from it in a loop, and add a new item when a button is
//    clicked. This is the smallest honest example of structure,
//    presentation and behaviour working together: the data is below, the
//    markup is created here, and the styling lives in styles.css.
// ---------------------------------------------------------------------
const walks = [
  { date: '2026-11-21', route: 'Lake Loop', km: 8 },
  { date: '2026-11-28', route: 'Frost Valley', km: 10 },
  { date: '2026-12-05', route: 'Sunset Ridge', km: 14 },
];

// A small pool the "add" button draws from, so every click produces a
// different but believable entry.
const extraWalks = [
  { date: '2026-12-12', route: 'Pine Belt Circuit', km: 11 },
  { date: '2026-12-19', route: 'Forest Traverse', km: 21 },
  { date: '2027-01-09', route: 'Old Quarry Path', km: 9 },
  { date: '2027-01-16', route: 'Ridge Traverse', km: 17 },
];

const logList = document.querySelector('#log-list');
const addButton = document.querySelector('#add-log-entry');
const logStatus = document.querySelector('#log-status');

// Builds one <li> for one object and returns it. Keeping this in its own
// function is what makes the loop below readable.
function createLogItem(walk) {
  const item = document.createElement('li');

  const when = document.createElement('time');
  when.dateTime = walk.date;
  // Intl formats the ISO date for the reader's locale instead of us
  // hard-coding "21 Nov 2026" in every entry.
  when.textContent = new Date(walk.date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const label = document.createElement('span');
  label.textContent = ` — ${walk.route}, ${walk.km} km`;

  item.append(when, label);
  return item;
}

// Renders the whole array. Called once on load and again after every
// change, so the DOM and the data can never disagree.
function renderLog() {
  if (!logList) return;

  logList.textContent = ''; // clear, then rebuild

  if (walks.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'log-empty';
    empty.textContent = 'No walks logged yet.';
    logList.append(empty);
    return;
  }

  walks.forEach((walk) => {
    logList.append(createLogItem(walk));
  });
}

renderLog();

// ---------------------------------------------------------------------
// 3. Step 10.2 - one event listener on one button.
// ---------------------------------------------------------------------
if (addButton) {
  addButton.addEventListener('click', () => {
    const next = extraWalks[walks.length % extraWalks.length];
    walks.push({ ...next });

    renderLog();

    // Change the text of an element, and its class, from JavaScript.
    if (logStatus) {
      logStatus.textContent = `Added "${next.route}". ${walks.length} walks in the log.`;
      logStatus.classList.add('is-updated');
    }

    // Scroll the newest entry into view, and let it flash once so the
    // reader can see what changed.
    const lastItem = logList.lastElementChild;
    if (lastItem) {
      lastItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      lastItem.style.backgroundColor = 'rgba(217, 119, 66, 0.16)';
      window.setTimeout(() => {
        lastItem.style.backgroundColor = '';
      }, 900);
    }
  });
}

// ---------------------------------------------------------------------
// 4. Step 8.1 - a fixed "back to top" button, created here so that the
//    three HTML files stay free of duplicated markup. position: fixed
//    keeps it in the viewport; the class toggle fades it in after 400px.
// ---------------------------------------------------------------------
const toTop = document.createElement('button');
toTop.type = 'button';
toTop.className = 'back-to-top';
toTop.setAttribute('aria-label', 'Back to top');
toTop.textContent = '↑';
document.body.append(toTop);

toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
  // classList.toggle with a boolean second argument adds or removes the
  // class according to the condition - no if/else needed.
  toTop.classList.toggle('is-visible', window.scrollY > 400);
});

// ---------------------------------------------------------------------
// 5. A tiny convenience: pressing "/" focuses the first field of the
//    membership form, if this page has one. Shows that the same script
//    can behave differently per page by testing for the element first.
// ---------------------------------------------------------------------
document.addEventListener('keydown', (event) => {
  if (event.key !== '/') return;
  const firstField = document.querySelector('.join-form input');
  if (firstField) {
    event.preventDefault();
    firstField.focus();
  }
});
