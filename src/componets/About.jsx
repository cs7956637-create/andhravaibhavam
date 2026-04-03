import React from 'react'
import city from "../assets/city.jpg"
import gemini from "../assets/gemini.png"


const About = () => {
  
      const highlights = [
    {
      title: "The Koh-i-Noor State",
      description: "Known as the Rice Bowl of India, Andhra Pradesh is home to the world-famous Koh-i-Noor diamond and a rich agricultural heritage.",
      icon: "💎"
    },
    {
      title : "Spiritual Heartland",
      description: "From the hilltop majesty of Tirumala to the ancient Buddhist sites at Amaravati, the state is a beacon of diverse faiths.",
      icon: "🛕"
    },
    {
      title: "Culinary Spice",
      description: "Famous for its fiery pickles, world-renowned Hyderabadi-style Biryanis, and the iconic Bandar Laddu.",
      icon: "🌶️"
    },
    {
      title: "974km Coastline",
      description: "Boasting the second-longest coastline in India, featuring pristine beaches like Rishikonda and the port city of Vizag.",
      icon: "🌊"
    }
  ];

  return (
    <div className="bg-orange-50 min-h-screen font-sans" >
      {/* Hero Section */}
     
      <section className="relative  mt-7 bg-no-repeat bg-cover bg-[50%]  py-20 px-6 text-center text-orange-500 "   >
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Discover Andhra Pradesh</h1>
           <p className="text-xl w-fill bg-blue-700 text-white">Where Tradition Meets Tomorrow</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">The Essence of Andhra</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Andhra Pradesh is a land of breathtaking variety. It is defined by the mighty rivers Krishna and Godavari, 
              which carve through its landscape to create lush deltas. Our mission with this site is to showcase 
              the "Andhra Speciality"—from the intricate weaves of Mangalagiri sarees to the rhythmic 
              grace of Kuchipudi dance.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Whether it's the tech hubs rising in the cities or the timeless traditions kept alive in our 
              villages, Andhra offers a unique blend of progress and heritage.
            </p>
          </div>
          <div className="bg-gray-200 h-64 md:h-80 rounded-xl shadow-lg flex items-center justify-center">
             <img src={gemini} className='rounded-lg'/>
          </div>
        </div>

        {/* Highlight Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border-t-4 border-orange-500">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-900 py-12 px-6 text-center text-white">
        <h2 className="text-2xl font-semibold mb-4">Explore the Beauty of the East Coast</h2>
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full transition-colors">
          View Gallery
        </button>
      </section>
    </div>
    

  
  )
}

export default About