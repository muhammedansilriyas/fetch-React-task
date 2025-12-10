import React, { useEffect, useState } from 'react'

function App() {

  const [posts, setPosts] = useState([])

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => response.json())
      .then(data => setPosts(data))
      .catch(err => console.log(err))
  }, [])

  return (
    <div>
      <h1>Users Data</h1>

      {posts.map((post) => (
        <div key={post.id}>
          <p>{post.name}</p>
        </div>
      ))}

    </div>
  )
}

export default App
