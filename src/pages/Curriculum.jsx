import React from 'react';

const skillCards = [
  {
    title: 'Social Skills',
    color: 'bg-red-600',
    img: '/images/social-skills.jpg', // Replace with actual path
  },
  {
    title: 'Cognitive Skills',
    color: 'bg-lime-300',
    img: '/images/cognitive-skills.jpg',
  },
  {
    title: 'Emotional Skills',
    color: 'bg-blue-900',
    img: '/images/emotional-skills.jpg',
  },
  {
    title: 'Physical Skills',
    color: 'bg-orange-500',
    img: '/images/physical-skills.jpg',
  },
];

const enrichmentCards = [
  {
    title: 'Language Development',
    color: 'bg-yellow-400',
    img: '/images/language-development.jpg',
  },
  {
    title: 'Literacy Development',
    color: 'bg-green-700',
    img: '/images/literacy-development.jpg',
  },
  {
    title: 'Art and Craft',
    color: 'bg-sky-400',
    img: '/images/art-craft.jpg',
  },
  {
    title: 'Creative skills',
    color: 'bg-cyan-900',
    img: '/images/creative-skills.jpg',
  },
];

export default function Curriculum() {
  return (
    <div className="py-10 px-2">
      {/* Main Title and Description */}
      <h1 className="text-4xl font-bold text-center mb-4" style={{ fontFamily: 'Pacifico, cursive' }}>
        Playschool Classes at TIME Kids Hosur
      </h1>
      <p className="text-lg text-center max-w-3xl mx-auto mb-10">
        At T.I.M.E. Kids, we provide the best preschool curriculum designed to build well-rounded development in young kids. Our structured and engaging approach ensures that children acquire essential life skills while having fun. Through interactive activities, play-based learning, and hands-on experiences, we focus on key skills provided for kids in preschool to prepare them for future academic and social success.
      </p>

      {/* Skills Section */}
      <div className="flex flex-wrap justify-center gap-8 mb-10">
        {skillCards.map((card, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <div className={`rounded-full ${card.color} p-2 mb-2`} style={{ width: '210px', height: '210px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src={card.img} alt={card.title} className="rounded-full object-cover w-[190px] h-[190px] border-4 border-white" />
            </div>
            <div className={`text-2xl font-semibold text-white w-[230px] py-4 text-center ${card.color} rounded-b-2xl`} style={{ fontFamily: 'Pacifico, cursive' }}>
              {card.title}
            </div>
          </div>
        ))}
      </div>

      {/* Enrichment Section */}
      <div className="flex flex-wrap justify-center gap-8 mb-10">
        {enrichmentCards.map((card, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <div className={`rounded-full ${card.color} p-2 mb-2`} style={{ width: '210px', height: '210px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src={card.img} alt={card.title} className="rounded-full object-cover w-[190px] h-[190px] border-4 border-white" />
            </div>
            <div className={`text-2xl font-semibold text-white w-[230px] py-4 text-center ${card.color} rounded-b-2xl`} style={{ fontFamily: 'Pacifico, cursive' }}>
              {card.title}
            </div>
          </div>
        ))}
      </div>

      {/* Social Skills Advantage Section */}
      <div className="bg-lime-300 rounded-lg p-6 max-w-5xl mx-auto mb-4">
        <div className="font-bold mb-2 text-lg" style={{ fontFamily: 'Pacifico, cursive' }}>Social skills - Building confidence & Cooperation</div>
        <div className="bg-[#f4f4de] p-4 rounded-lg">
          <p>
            The best preschool curriculum develops social skills by encouraging children to interact, share, and team up with their classmates in a secure and safe environment through group activities, story telling, and play, kids learn the importance of<br />
            <span className="font-bold text-lg">✓ Teamwork & Cooperation</span> – Engaging in group tasks and games<br />
            <span className="font-bold text-lg">✓ Empathy & Respect</span> – Understanding emotions and practicing kindness<br />
            <span className="font-bold text-lg">✓ Positive Relationships</span> – Developing friendships and communication skills
          </p>
          <p className="mt-2">
            At T.I.M.E. Kids, we ensure that skills provided for kids in preschool lay the foundation for confident and socially aware individuals.
          </p>
        </div>
      </div>
    </div>
  );
}
