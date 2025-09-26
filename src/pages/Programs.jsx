import React from 'react';

const programs = [
  {
    color: 'bg-green-600',
    icon: '⚽',
    title: 'Play group',
    description: 'The Journey Starts here Your child’s First Pit-Stop.',
    age: '2 yrs to 3 yrs',
  },
  {
    color: 'bg-yellow-400',
    icon: '👶',
    title: 'Nursery',
    description: 'The Martian rocket is fueled. Now your child is ready for nursery.',
    age: '3 yrs to 4 yrs',
  },
  {
    color: 'bg-blue-800',
    icon: '🧑‍🏫',
    title: 'Pre-Primary 1',
    description: 'Here your child will land in Pre-Primary 1, The world of Conceptual Learning',
    age: '4 yrs to 5 yrs',
  },
  {
    color: 'bg-red-600',
    icon: '🧑‍💻',
    title: 'Pre-Primary 2',
    description: 'Your child will expand his/her world in Pre-Primary 2, By Exploring New Languages and Writing Skills',
    age: '5 yrs to 6 yrs',
  },
  {
    color: 'bg-orange-500',
    icon: '🤝',
    title: 'Day care facility',
    description: 'Safe nurturing environment with supervision.',
    bottom: true
  },
  {
    color: 'bg-teal-900',
    icon: '🌞',
    title: 'Summer camps',
    description: 'Fun, activity-filled summer programs for kids.',
    bottom: true
  },
  {
    color: 'bg-cyan-400',
    icon: '🏫',
    title: 'After School Activity',
    description: 'Engaging, supervised programs after school hours.',
    bottom: true
  },
];

export default function Programs() {
  return (
    <div className="py-8 px-2">
      <h1 className="text-3xl font-bold mb-4 text-center">Programs</h1>
      <div className="flex flex-wrap justify-center gap-8">
        {programs.slice(0, 4).map((prog, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center ${prog.color} text-white rounded-full w-64 h-64 p-5 justify-center`}
            style={{ minWidth: '250px', minHeight: '250px' }}
          >
            <div className="text-5xl mb-2">{prog.icon}</div>
            <div className="font-bold text-2xl mb-2">{prog.title}</div>
            {prog.description && <div className="text-center mb-1">{prog.description}</div>}
            {prog.age && <div className="mt-2">{prog.age}</div>}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-8 mt-8">
        {programs.slice(4).map((prog, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center ${prog.color} text-white rounded-full w-64 h-64 p-5 justify-center`}
            style={{ minWidth: '250px', minHeight: '250px' }}
          >
            <div className="text-5xl mb-2">{prog.icon}</div>
            <div className="font-bold text-2xl mb-2">{prog.title}</div>
            {prog.description && <div className="text-center">{prog.description}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
