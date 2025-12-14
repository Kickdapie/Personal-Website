export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-primary-50 pt-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 animate-fade-in">
          Danny Nguyen
        </h1>
        <img src="/Headshot.jpg" alt="My headshot" className="w-48 h-48 rounded-full mx-auto mb-6 object-cover object-top shadow-lg" />
        <h3 className="text-5xl md:text-6xl font-bold text-gray-500 mb-6 animate-fade-in">
          Computer Science Student
        </h3>
        <p className="text-xl md:text-2xl text-gray-600 mb-4">
          Specializing in <span className="text-primary-600 font-semibold">Artificial Intelligence</span>,{' '}
          <span className="text-primary-600 font-semibold">Human–AI Interaction</span>, and{' '}
          <span className="text-primary-600 font-semibold">Data Science</span>
        </p>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Accelerated degree path • Graduate-level research • Production-grade software
        </p>
        <div className="mt-8">
          <a
            href="#about"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  )
}

