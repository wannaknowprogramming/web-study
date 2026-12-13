import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

function decodeJwt(token) {
  const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
  return JSON.parse(decodeURIComponent(atob(payload).split('').map((char) => `%${(`00${char.charCodeAt(0).toString(16)}`).slice(-2)}`).join('')));
}

function App() {
  const buttonRef = useRef(null);
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('google-user') || 'null'));
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!clientId) { setMessage('Добавьте VITE_GOOGLE_CLIENT_ID в файл .env.local'); return; }
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.onload = () => {
      window.google.accounts.id.initialize({ client_id: clientId, callback: (response) => {
        const profile = decodeJwt(response.credential);
        setUser(profile); localStorage.setItem('google-user', JSON.stringify(profile)); setMessage('');
      }});
      window.google.accounts.id.renderButton(buttonRef.current, { theme: 'outline', size: 'large', text: 'signin_with' });
    };
    document.head.appendChild(script);
    return () => script.remove();
  }, []);

  const logout = () => { setUser(null); localStorage.removeItem('google-user'); setMessage('Вы вышли из аккаунта'); };

  return <section className="page" aria-labelledby="title">
    <header><p className="eyebrow">Лабораторная работа №6</p><h1 id="title">Вход через Google</h1><p>Демонстрация SSO: Google подтверждает личность пользователя, а приложение получает его профиль.</p></header>
    <main className="card">
      {user ? <div className="profile"><img src={user.picture} alt="" /><div><h2>Вы вошли</h2><p>{user.name}</p><p className="muted">{user.email}</p><button onClick={logout}>Выйти</button></div></div> : <><h2>Авторизация</h2><p className="muted">Нажмите кнопку ниже, чтобы пройти вход через Google.</p><div ref={buttonRef} />{message && <p className="message">{message}</p>}</>}
    </main>
    <footer>SSO реализован через Google Identity Services. Токен обрабатывается только в браузере.</footer>
  </section>;
}

createRoot(document.querySelector('#root')).render(<App />);
