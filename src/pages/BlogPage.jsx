import React from 'react';

const blogPosts = [
  {
    image: '/images/blog1.jpg',
    title: 'Creating a Calm and Nurturing Preschool Environment',
    date: '2025-09-12',
    content: 'When it comes to early childhood education, the environment plays a crucial role in shaping a child’s learning and development.',
    author: 'TIME KIDS'
  },
  {
    image: '/images/blog2.jpg',
    title: 'Best Play School in Hosur | TimeKids Early Learning',
    date: '2025-09-18',
    content: 'Choosing the right preschool is one of the most important decisions for your child’s future.',
    author: 'TIME KIDS'
  },
  {
    image: '/images/blog3.jpg',
    title: 'Fun with Numbers and Letters',
    date: '2025-09-21',
    content: 'Play-based activities make learning math and language engaging for children.',
    author: 'TIME KIDS'
  },
  {
    image: '/images/blog4.jpg',
    title: 'Outdoor Play and Exploration',
    date: '2025-09-25',
    content: 'Outdoor games and nature walks help build social and physical skills.',
    author: 'TIME KIDS'
  },
  {
    image: '/images/blog5.jpg',
    title: 'Creative Craft Day Highlights',
    date: '2025-09-26',
    content: 'A look at our vibrant classroom craft and creativity sessions.',
    author: 'TIME KIDS'
  },
  // 5 additional blog posts:
  {
    image: '/images/blog6.jpg',
    title: 'Festival Celebrations at School',
    date: '2025-09-27',
    content: 'Children enjoy dressing up and celebrating cultural events.',
    author: 'TIME KIDS'
  },
  {
    image: '/images/blog7.jpg',
    title: 'Teamwork in the Classroom',
    date: '2025-09-29',
    content: 'Group activities help kids learn teamwork and cooperation.',
    author: 'TIME KIDS'
  },
  {
    image: '/images/blog8.jpg',
    title: 'Building Empathy Through Stories',
    date: '2025-09-30',
    content: 'Story time helps children understand emotions and respect.',
    author: 'TIME KIDS'
  },
  {
    image: '/images/blog9.jpg',
    title: 'Science Experiments for Little Learners',
    date: '2025-10-01',
    content: 'Simple experiments make science fun and accessible.',
    author: 'TIME KIDS'
  },
  {
    image: '/images/blog10.jpg',
    title: 'Celebrating Achievements',
    date: '2025-10-02',
    content: 'Recognizing milestones motivates children in their growth journey.',
    author: 'TIME KIDS'
  },
];

export default function BlogPage() {
  return (
    <div className="flex min-h-screen bg-[#fcf5f5]">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg border-r min-h-screen flex flex-col pt-10">
        <h2 className="font-bold text-lg px-8 mb-6 text-gray-800">Admin Dashboard [TIMEKIDS]</h2>
        <nav className="flex flex-col space-y-2 px-6">
          <button className="py-2 text-left rounded hover:bg-gray-100">Mailcontacts</button>
          <button className="py-2 text-left rounded hover:bg-gray-100">Admissioncontacts</button>
          <button className="py-2 text-left rounded hover:bg-gray-100 text-red-500">Logout</button>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'Pacifico, cursive' }}>Blogs</h1>
          <button
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded text-lg"
            onClick={() => alert('Add blog clicked')}
          >
            Add blog
          </button>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {blogPosts.map((b, idx) => (
            <article key={idx} className="bg-white rounded-2xl shadow-md p-8 flex flex-col items-center mb-4">
              <img src={b.image} alt={b.title} className="w-full h-48 object-cover rounded-xl mb-4" />
              <h2 className="text-2xl font-bold text-center mb-2" style={{ fontFamily: 'Pacifico, cursive' }}>{b.title}</h2>
              <p className="text-gray-700 text-base mb-2 text-center">{b.content}</p>
              <a href="#" className="text-red-600 mb-2 block">Read more</a>
              <div className="flex justify-between w-full text-sm text-gray-700 mt-auto">
                <span className="font-semibold">{b.author}</span>
                <span className="font-semibold">{b.date}</span>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
