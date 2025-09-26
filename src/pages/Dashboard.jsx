import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Dashboard(){
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [image, setImage] = useState(null)
  const [blogs, setBlogs] = useState([])
  const navigate = useNavigate()

  useEffect(()=>{
    const raw = localStorage.getItem('blogs') || '[]'
    setBlogs(JSON.parse(raw))
  },[])

  function handleImage(e){
    const file = e.target.files[0]
    if(!file) return
    const reader = new FileReader()
    reader.onload = () => setImage(reader.result)
    reader.readAsDataURL(file)
  }

  function addBlog(e){
    e.preventDefault()
    if(!title || !content) { alert('Title and content required'); return }
    const newBlog = { title, content, image, date: new Date().toISOString() }
    const updated = [...blogs, newBlog]
    localStorage.setItem('blogs', JSON.stringify(updated))
    setBlogs(updated)
    setTitle(''); setContent(''); setImage(null)
    alert('Blog added — it will appear on the Blog page.')
    navigate('/blog')
  }

  function logout(){
    sessionStorage.removeItem('isLoggedIn')
    navigate('/login')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="space-x-2">
          <button onClick={logout} className="px-3 py-1 border rounded">Logout</button>
        </div>
      </div>

      <section className="bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold mb-3">Add Blog</h2>
        <form onSubmit={addBlog} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Title</label>
            <input value={title} onChange={e=>setTitle(e.target.value)} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="block text-sm mb-1">Image</label>
            <input type="file" accept="image/*" onChange={handleImage} />
            {image && <img src={image} alt="preview" className="mt-2 w-48 h-32 object-cover rounded" />}
          </div>
          <div>
            <label className="block text-sm mb-1">Content (HTML allowed)</label>
            <textarea value={content} onChange={e=>setContent(e.target.value)} rows={6} className="w-full border px-3 py-2 rounded" placeholder="<p>Your content here</p>" />
          </div>
          <div className="flex justify-end">
            <button className="px-4 py-2 bg-green-600 text-white rounded" type="submit">Add Blog</button>
          </div>
        </form>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-3">Existing Blogs</h2>
        <div className="space-y-3">
          {blogs.length===0 && <p>No blogs yet.</p>}
          {blogs.slice().reverse().map((b, i)=>(
            <div key={i} className="bg-white border rounded p-3">
              <div className="flex gap-3">
                {b.image && <img src={b.image} alt="" className="w-24 h-16 object-cover rounded" />}
                <div>
                  <h3 className="font-semibold">{b.title}</h3>
                  <p className="text-sm text-gray-600">{new Date(b.date).toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
