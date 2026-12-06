import { useEffect, useState } from 'react';
import axios from 'axios';

const apiUrl = 'https://jsonplaceholder.typicode.com/posts?_limit=5';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState('Загрузка публикаций...');

  useEffect(() => {
    axios.get(apiUrl)
      .then(({ data }) => { setPosts(data); setStatus(''); })
      .catch(() => setStatus('Не удалось загрузить публикации'));
  }, []);

  return <section className="micro-card react-card" aria-labelledby="react-title">
    <p className="micro-label">Микрофронтенд React</p>
    <h2 id="react-title">Публикации React</h2>
    {status && <p>{status}</p>}
    <ul>{posts.map((post) => <li key={post.id}>{post.title}</li>)}</ul>
  </section>;
}
