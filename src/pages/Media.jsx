import React from 'react';

// Dummy images array -- replace with your actual image paths/names
const galleryImages = [
  '/images/media1.jpg',
  '/images/media2.jpg',
  '/images/media3.jpg',
  '/images/media4.jpg',
  '/images/media5.jpg',
  '/images/media6.jpg'
];

export default function Media() {
  return (
    <div className="py-10 px-2">
      {/* YouTube Video Section */}
      <div className="mb-8 flex justify-center">
        <iframe
          width="960"
          height="540"
          src="https://www.youtube.com/embed/15esmSD8mIY?list=RD15esmSD8mIY"  // Replace with your actual video ID
          title="TIME Kids Hosur Campus"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded-lg shadow-md"
        />
      </div>
      {/* Description and Headings */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Pacifico, cursive' }}>
          Our Media Gallery – Moments of Joy and Learning at T.I.M.E. Kids Hosur
        </h2>
        <p className="text-lg max-w-3xl mx-auto mb-5">
          At T.I.M.E. Kids the best play school with daycare in Hosur, we believe that learning goes beyond classrooms. Every day is filled with exciting activities, creative exploration, and memorable moments that help children grow with confidence and happiness. Our Media Gallery showcases these special moments — from classroom activities and celebrations to outdoor fun and creative workshops.
        </p>
        <p className="text-lg max-w-3xl mx-auto mb-5">
          As one of the best play schools in Hosur, we regularly conduct a variety of events and programs that make learning interesting and encourage creativity in every kid. Whether it's art and craft time, nature styled learning days, festival celebrations, or outdoor activities, each activity is designed to improve overall development in a safe and secure environment.
        </p>
      </div>
      {/* Highlights Section */}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Pacifico, cursive' }}>
          Explore Our Media Highlights
        </h3>
        <ul className="list-disc text-left max-w-2xl mx-auto mb-4">
          <li>Classroom Activities: Watch how we make learning fun through interactive lessons and hands-on experiences.</li>
          <li>Art and Craft Sessions: Watch young kids reveal their imagination through colours and creative thinking.</li>
          <li>School Events Celebrations: From annual day events to cultural festivals, we celebrate every occasion with enthusiasm and joy.</li>
          <li>Outdoor Play Field Trips: View exciting moments of playtime and exploration beyond the classroom.</li>
        </ul>
        <p className="mb-4">Looking for the best playschool in Hosur? Take a look at our gallery below and experience the world of T.I.M.E. Kids Hosur.</p>
        <p>Contact T.I.M.E Kids to learn about our playschool! We welcome families into our caring and safe learning environment, where early education, fun, and creativity come together.</p>
      </div>
      {/* Photo Gallery Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12">
        {galleryImages.map((img, idx) => (
          <div key={idx} className="rounded-lg overflow-hidden shadow-md">
            <img src={img} alt={`Media Gallery ${idx+1}`} className="w-full h-72 object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
