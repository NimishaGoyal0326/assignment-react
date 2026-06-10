import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail('')
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <section id="newsletter" className="py-20 px-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-5xl font-bold text-white mb-6">Subscribe to our newsletter</h2>
        <p className="text-xl text-indigo-100 mb-10">
          Stay updated with the latest insights, opportunities, and stories from our community
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-6 py-4 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
            required
          />
          <button
            type="submit"
            className="bg-white text-indigo-600 font-bold px-8 py-4 rounded-lg hover:bg-indigo-50 transition duration-300 transform hover:scale-105"
          >
            Subscribe
          </button>
        </form>

        {submitted && (
          <div className="mt-4 p-4 bg-white bg-opacity-20 text-white rounded-lg animate-fade-in">
            Thanks for subscribing! Check your email for confirmation.
          </div>
        )}

        <p className="text-indigo-100 text-sm mt-8">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  )
}
