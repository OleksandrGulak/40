import { useEffect, useState } from 'react'

const Posts = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchPosts = () => {
    setLoading(true)
    setError(null)

    setTimeout(() => {
      fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
        .then((res) => {
          if (!res.ok) throw new Error('Помилка завантаження')
          return res.json()
        })
        .then((data) => {
          setPosts(data)
          setLoading(false)
        })
        .catch((err) => {
          setError(err.message)
          setLoading(false)
        });
    }, 3000)
  };

  useEffect(() => {
    fetchPosts()
  }, [])

  return (
    <div>
      <h2>Список постів:</h2>

      <button onClick={fetchPosts} className="btn btn-primary mb-3">
        🔄 Повторити запит
      </button>

      {loading && <p>⏳ Завантаження даних...</p>}
      {error && <p style={{ color: 'red' }}>❌ Помилка: {error}</p>}

      {!loading && !error && (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <strong>{post.title}</strong>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Posts