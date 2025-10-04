export default function HomePage() {
  return (
    <div className="flex flex-col items-center text-center">
      <img
        src="/anfal.jpg"
        alt="Profile"
        className="w-40 h-40 rounded-full shadow-lg mb-4"
      />
      <h2 className="text-3xl font-bold mb-2">Welcome to My Portfolio</h2>
      <p className="max-w-2xl text-lg text-gray-600">
        I am Syed Anfal Haider Shah, an enthusiastic learner and aspiring AI engineer. 
        Explore my journey, projects, and ways to connect with me.
      </p>
    </div>
  )
}
