export default function OfferSection() {
  const offers = [
    {
      icon: '💡',
      title: 'Innovation',
      description: 'Access cutting-edge tools and resources to drive your ideas forward'
    },
    {
      icon: '🎓',
      title: 'Learning',
      description: 'Continuous growth through mentorship and skill development programs'
    },
    {
      icon: '🤝',
      title: 'Community',
      description: 'Connect with like-minded professionals and expand your network globally'
    },
    {
      icon: '🌟',
      title: 'Excellence',
      description: 'Work on impactful projects that make a difference in the world'
    },
  ];

  return (
    <section id="offer" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 animate-fade-in">What we offer you</h2>
          <p className="text-xl text-gray-600 animate-fade-in" style={{animationDelay: '0.1s'}}>
            Unlocking opportunities for growth and success
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {offers.map((offer, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-xl shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-2 animate-fade-in"
              style={{animationDelay: `${0.1 + index * 0.1}s`}}
            >
              <div className="text-5xl mb-4">{offer.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{offer.title}</h3>
              <p className="text-gray-600 text-lg">{offer.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
