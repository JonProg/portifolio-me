// Navigation: each section is identified by its URL hash.
const pages = document.querySelectorAll("main section");
const tabs = document.querySelectorAll("[data-page]");

function showPage() {
  const requested = location.hash.slice(1) || "home";

  const id = [...pages].some(page => page.id === requested)
    ? requested
    : "home";

  pages.forEach(page => {
    page.hidden = page.id !== id;
  });

  tabs.forEach(tab => {
    const active = tab.dataset.page === id;

    tab.classList.toggle("active", active);

    if (active) {
      tab.setAttribute("aria-current", "page");
    } else {
      tab.removeAttribute("aria-current");
    }
  });

  // Reinicia a animação da página atual
  animatePage(id);
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    location.hash = tab.dataset.page;
  });
});

window.addEventListener("hashchange", showPage);

showPage();

tabs.forEach(tab => {
  tab.addEventListener('click', () => { location.hash = tab.dataset.page; });
});
window.addEventListener('hashchange', showPage);
showPage();

// Theme switcher.
const themeButtons = document.querySelectorAll('[data-theme]');
themeButtons.forEach(button => {
  button.addEventListener('click', () => {
    const isLight = button.dataset.theme === 'light';
    document.documentElement.classList.toggle('light', isLight);
    themeButtons.forEach(item => {
      item.classList.toggle('on', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    });
  });
});

// Store the original English HTML, including bold text in the introduction.
const translatedElements = document.querySelectorAll('[data-pt]');
translatedElements.forEach(element => { element.dataset.en = element.innerHTML; });
document.getElementById('lang').addEventListener('click', () => {
  const portuguese = document.documentElement.classList.toggle('pt');
  document.documentElement.lang = portuguese ? 'pt-BR' : 'en';
  translatedElements.forEach(element => {
    element.innerHTML = portuguese ? element.dataset.pt : element.dataset.en;
  });
});
