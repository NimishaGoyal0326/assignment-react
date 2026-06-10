export default function TeamSection() {
  const team = [
    { name: 'Sarah Chen', role: 'CEO & Co-founder', color: 'bg-green-500', initials: 'S' },
    { name: 'Grace Johnson', role: 'CTO & Co-founder', color: 'bg-blue-500', initials: 'G' },
    { name: 'Lucas Martinez', role: 'Design Lead', color: 'bg-purple-500', initials: 'L' },
    { name: 'Yuki Tanaka', role: 'Product Manager', color: 'bg-yellow-400', initials: 'Y' },
    { name: 'James Wilson', role: 'Lead Developer', color: 'bg-indigo-600', initials: 'J' },
    { name: 'Bella Thompson', role: 'Marketing Head', color: 'bg-pink-500', initials: 'B' },
  ];

  return (
    <section id="team" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold mb-4 text-center animate-fade-in">Tomorrow should be better than today</h2>
        <p className="text-center text-xl text-gray-600 mb-16 animate-fade-in" style={{animationDelay: '0.1s'}}>
          Meet the exceptional team driving innovation and collaboration
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {team.map((member, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center hover:transform hover:scale-105 transition duration-300 animate-fade-in"
              style={{animationDelay: `${0.1 + index * 0.1}s`}}
            >
              <div className={`${member.color} w-32 h-32 rounded-full flex items-center justify-center text-white text-5xl font-bold mb-6 shadow-lg hover:shadow-2xl transition transform`}>
                {member.initials}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
              <p className="text-gray-600 text-lg">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
