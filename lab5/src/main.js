import { registerApplication, start } from 'single-spa';
import './style.css';

const root = document.querySelector('#root');
root.innerHTML = `
  <section class="shell">
    <header class="topbar">
      <div>
        <p class="eyebrow">Лабораторная работа №5</p>
        <h1>Портал микрофронтендов</h1>
      </div>
      <nav aria-label="Навигация по приложениям">
        <a href="/">Главная</a>
        <a href="/react">React</a>
        <a href="/vue">Vue</a>
      </nav>
    </header>
    <main>
      <div id="home" class="home-view">
        <h2>Single-SPA оркестратор</h2>
        <p>Выберите маршрут. Оркестратор подключит соответствующий микрофронтенд без перезагрузки страницы.</p>
        <div class="route-cards"><a href="/react">Открыть приложение React →</a><a href="/vue">Открыть приложение Vue →</a></div>
      </div>
      <div id="react-mf"></div>
      <div id="vue-mf"></div>
    </main>
    <footer>React и Vue подключены как независимые приложения Single-SPA</footer>
  </section>
`;

const isRoute = (route) => (location.pathname === route || location.pathname.startsWith(`${route}/`));

registerApplication({
  name: 'react-mf',
  app: () => import('./react-mf/main.jsx'),
  activeWhen: () => isRoute('/react')
});

registerApplication({
  name: 'vue-mf',
  app: () => import('./vue-mf/main.js'),
  activeWhen: () => isRoute('/vue')
});

const updateHome = () => {
  document.querySelector('#home').hidden = location.pathname !== '/';
};
window.addEventListener('single-spa:routing-event', updateHome);
updateHome();
start();
