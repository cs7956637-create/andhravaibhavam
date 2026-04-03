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
    },
    {
    title: "Birthplace of Kuchipudi",
    description: "The state is the cradle of Kuchipudi, one of India's eight classical dances, known for its graceful footwork and dramatic storytelling.",
    icon: "💃"
  },
  {
    title: "Artisanal Legacy",
    description: "Home to the world-famous Kondapalli wooden toys and the intricate 'Kalamkari' hand-painted textiles from Srikalahasthi.",
    icon: "🎨"
  },
  {
    title: "Grandeur of the Ghats",
    description: "Explore the misty Araku Valley and the ancient Borra Caves, home to million-year-old stalactite and stalagmite formations.",
    icon: "⛰️"
  },
  {
    title: "The GI Sweetheart",
    description: "Taste the 'Atreyapuram Pootharekulu', a paper-thin sugar-coated wafer sweet that holds a prestigious Geographical Indication tag.",
    icon: "🍯"
  }

  ];

  return (
    <div className="" >
     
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
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:border-blue-500 hover:shadow-md transition-shadow border-t-4">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

     
    </div>
    

  
  )
}

export default About