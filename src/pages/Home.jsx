import React from 'react';

export default function Home() {
  return (
    <div className="bg-gray-100">
      <div className="w-full flex justify-center items-center">
        <img src="/banner.jpg" alt="Banner" style={{ width: '100%', maxHeight: 400, objectFit: 'cover' }} />
      </div>
      {/* Admissions Info & Why Select */}
      <section className="bg-cyan-400 p-8 mx-8 mt-6 rounded-lg flex flex-col md:flex-row gap-8">
        <div className="flex-1 flex flex-col items-center gap-3">
          <img src="/image1.jpg" alt="children" className="rounded-lg w-full mb-3" />
          <img src="/image2.jpg" alt="child" className="rounded-lg w-full" />
        </div>
        <div className="flex-1 space-y-4">
          <h1 className="text-2xl font-bold">Welcome to T.I.M.E. Kids – The Best Preschool in Hosur</h1>
          <p className="font-semibold text-red-600">Admissions open for the academic year 2025-2026</p>
          <p>At T.I.M.E. Kids, we are committed to offering a safe, nurturing, and stimulating environment that encourages your child's early education and development. We know how significant the initial years are to shape the child for the rest of his life, and therefore, best preschool in Hosur or a nurturing and protective daycare center in Hosur, we aim to create a strong foundation by means of play-based learning, exploration, and imagination.</p>
          <p>Reach out to us today to learn more about our programs and how we can assist in crafting your child's promising future!</p>
          <p>Whether you are looking for the best preschool in Hosur or a reliable daycare center, T.I.M.E. Kids are committed to your child's development at every step.</p>
          <p>Our carefully crafted curriculum promotes curiosity, socialization, emotional intelligence, and cognitive development, which allows children to learn in a fun way.</p>

          <h2 className="text-xl font-bold">Why Select T.I.M.E. Kids - Hosur</h2>
          <ul className="list-disc ml-6">
            <li>Safe and Caring environment: We put your child's safety and well-being first with secure, clean, and child-safe facilities.</li>
            <li>Experienced and Caring Staff: Our staff of well-trained care providers and educators provide individual attention and care for every child.</li>
            <li>Holistic Learning Approach: Through a combination of academics, arts, physical education, and hands-on learning, we build balanced development.</li>
            <li>Interactive Play Areas and Classrooms: Created to inspire originality and foster self-directed thinking.</li>
          </ul>
          <p>At <b>T.I.M.E. Kids - Hosur</b>, every child is given the freedom to express, explore, and discover in a positive and encouraging atmosphere.</p>

          <h2 className="text-xl font-bold">Visit Us</h2>
          <p>If you are looking for a safe and best playschool and daycare in Hosur, visit <b>T.I.M.E. Kids</b> to experience our learning spaces and meet our passionate team.</p>
        </div>
      </section>

      {/* Skills/Programs */}
      <section className="bg-white py-8 rounded-lg mx-8 my-6">
        <div className="flex flex-col items-center">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="flex flex-col items-center">
              <img src="/image1.jpg" className="rounded-full w-32 h-32 object-cover mb-2 border-4 border-red-600" />
              <div className="bg-red-600 px-4 py-2 rounded-b-2xl text-white text-lg font-bold text-center">Social Skills- Communication and teamwork</div>
            </div>
            <div className="flex flex-col items-center">
              <img src="/image1.jpg" className="rounded-full w-32 h-32 object-cover mb-2 border-4 border-lime-400" />
              <div className="bg-lime-400 px-4 py-2 rounded-b-2xl text-white text-lg font-bold text-center">Cognitive Skills - Problem-solving abilities</div>
            </div>
            <div className="flex flex-col items-center">
              <img src="/image1.jpg" className="rounded-full w-32 h-32 object-cover mb-2 border-4 border-blue-900" />
              <div className="bg-blue-900 px-4 py-2 rounded-b-2xl text-white text-lg font-bold text-center">Emotional Skills - Confidence and resilience</div>
            </div>
            <div className="flex flex-col items-center">
              <img src="/image1.jpg" className="rounded-full w-32 h-32 object-cover mb-2 border-4 border-orange-500" />
              <div className="bg-orange-500 px-4 py-2 rounded-b-2xl text-white text-lg font-bold text-center">Physical Skills - Motor skills & play</div>
            </div>
          </div>
          <button className="bg-red-500 text-white px-8 py-3 rounded-xl text-lg font-semibold mb-3">View More</button>
        </div>
      </section>


      {/* Contact/Admission Forms */}

      <section className="flex gap-8 px-8 py-8">
        <div className="bg-lime-400 rounded-xl p-8 w-1/2">
          <p className="mb-4">Looking for the best daycare in Hosur or a daycare center for kids in Hosur? Contact us today!</p>
          <form className="space-y-5">
            <div className="flex gap-4">
              <input type="text" placeholder="Name" className="flex-1 p-4 rounded-lg" />
              <input type="text" placeholder="Mobile Number" className="flex-1 p-4 rounded-lg" />
            </div>
            <div className="flex gap-4">
              <input type="email" placeholder="Email" className="flex-1 p-4 rounded-lg" />
              <input type="text" placeholder="Select Location" className="flex-1 p-4 rounded-lg" />
            </div>
            <textarea placeholder="Message" rows={3} className="w-full p-4 rounded-lg" />
            <button type="submit" className="w-full bg-red-500 text-white font-bold py-4 rounded-lg text-xl mt-3">Submit</button>
          </form>
        </div>
        <div className="w-1/2">
          <img src="/image2.jpg" alt="Admission" className="rounded-xl w-full h-96 object-cover" />
        </div>
      </section>
      {/* Media Gallery */}
      <section className="bg-blue-900 text-white py-8 px-2 my-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center">
          {['101529', '101443', '101512', '101342', '101415', '101431'].map((file, i) => (
            <div key={i} className="border-4 border-white rounded-lg overflow-hidden">
              <img src={`/image1.jpg`} alt={`Media ${i + 1}`} className="w-64 h-48 object-cover" />
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-6">
          <button className="bg-red-500 text-white px-8 py-3 rounded-xl text-lg font-semibold">View More</button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-8 rounded-lg mx-8 my-6">
        <div className="flex justify-center gap-8">
          <div className="bg-red-50 p-8 rounded-xl w-1/3">
            <p className="mb-4">I am happy to be a part in Time kids . She never hesitates to come to school. Teachers are very friendly and cooperative with kids and parents too.</p>
            <div className="font-bold text-xl">Evlyn Joshica</div>
          </div>
          <div className="bg-red-50 p-8 rounded-xl w-1/3">
            <p className="mb-4">My daughter is improving regularly, all teachers are very good and we are grateful to the school teachers. Thanks to TIME KIDS</p>
            <div className="font-bold text-xl">Saptaita Roy</div>
          </div>
        </div>
      </section>

      <section className="flex gap-8 px-8 py-8">
        <div className="bg-green-700 rounded-xl p-8 w-1/2">
          <form className="space-y-5">
            <div className="flex gap-4">
              <input type="text" placeholder="Parent Name" className="flex-1 p-4 rounded-lg" />
              <input type="email" placeholder="Parent Email" className="flex-1 p-4 rounded-lg" />
            </div>
            <div className="flex gap-4">
              <input type="text" placeholder="Child Name" className="flex-1 p-4 rounded-lg" />
              <input type="text" placeholder="Child Age" className="flex-1 p-4 rounded-lg" />
            </div>
            <input type="text" placeholder="Select Location" className="w-full p-4 rounded-lg" />
            <input type="text" placeholder="Mobile" className="w-full p-4 rounded-lg" />
            <textarea placeholder="Message" rows={3} className="w-full p-4 rounded-lg" />
            <button type="submit" className="w-full bg-red-500 text-white font-bold py-4 rounded-lg text-xl mt-3">Submit</button>
          </form>
        </div>
        <div className="w-1/2">
          <img src="/image1.jpg" alt="Contact Child" className="rounded-xl w-full h-96 object-cover" />
        </div>
      </section>
    </div>
  );
}
