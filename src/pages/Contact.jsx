import React from 'react';

export default function Contact() {
  return (
    <div className="py-10 px-2">
      {/* WHY SELECT Section */}
      <div className="mb-8">
        <h2 className="text-4xl font-semibold text-center mb-6" style={{ fontFamily: 'Pacifico, cursive' }}>
          Why Select T.I.M.E. Kids - Hosur
        </h2>
        <ul className="list-disc ml-8 text-lg mb-4">
          <li>Safe and Caring Environment: We put your child's safety and well-being first with secure, clean, and child-safe facilities.</li>
          <li>Experienced and Caring Staff: Our staff of well-trained care providers and educators provide individual attention and care for every child.</li>
          <li>Holistic Learning Approach: Through a combination of academics, arts, physical education, and hands-on learning, we build balanced development.</li>
          <li>Interactive Play Areas and Classrooms: Created to inspire originality and foster self-directed thinking.</li>
        </ul>
        <p className="text-md text-center">
          At <span className="font-bold">T.I.M.E. Kids - Hosur</span>, every child is given the freedom to express, explore, and discover in a positive and encouraging atmosphere.
        </p>
      </div>
      {/* VISIT US Section */}
      <div className="mb-10 text-center">
        <h3 className="text-3xl font-bold mb-1" style={{ fontFamily: 'Pacifico, cursive' }}>Visit Us</h3>
        <p className="text-lg">
          If you are looking for a safe and best playschool and daycare in Hosur, visit <span className="font-bold">T.I.M.E. Kids</span> to experience our vibrant learning spaces and meet our passionate team.
        </p>
        <p className="mt-2 text-red-600 font-semibold">Contact Us Today</p>
      </div>
      {/* CONTACT FORM & MAP Section */}
      <div className="flex flex-col md:flex-row gap-8 items-start justify-center bg-green-700 p-8 rounded-lg mb-10">
        {/* Form */}
        <form className="flex-1 max-w-md">
          <div className="flex gap-4 mb-4">
            <input type="text" placeholder="Parent Name" className="w-1/2 p-3 rounded-lg mb-2" />
            <input type="email" placeholder="Parent Email" className="w-1/2 p-3 rounded-lg mb-2" />
          </div>
          <div className="flex gap-4 mb-4">
            <input type="text" placeholder="Child Name" className="w-1/2 p-3 rounded-lg mb-2" />
            <input type="text" placeholder="Child Age" className="w-1/2 p-3 rounded-lg mb-2" />
          </div>
          <input type="text" placeholder="Select Location" className="w-full p-3 rounded-lg mb-4" />
          <input type="text" placeholder="Mobile" className="w-full p-3 rounded-lg mb-4" />
          <textarea placeholder="Message" rows={3} className="w-full p-3 rounded-lg mb-4" />
          <button type="submit" className="w-full bg-red-600 text-white py-3 rounded-lg font-bold text-lg">Submit</button>
        </form>
        {/* MAP */}
        <div className="flex-1 min-w-[350px] h-[350px] rounded-lg overflow-hidden">
          <iframe
            title="TIME Kids Preschool, Dharga, Hosur"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.6154787514193!2d77.83288128979573!3d12.713674287410112!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae7b36b92e49a3%3A0xde7b88df3e7a5b41!2sTIME%20Kids%20Preschool%2C%20Dharga%2C%20Hosur!5e0!3m2!1sen!2sin!4v1665418258290!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
      {/* CONTACT IMAGE (hands with letters) */}
      <div className="flex justify-center mb-6">
        <img src="contact-hands.jpg" alt="Contact Us" className="w-full max-w-3xl rounded-lg" />
      </div>
    </div>
  );
}
