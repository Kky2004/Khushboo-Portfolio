
import { useState } from "react";
export default function Projects() {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen1, setIsOpen1] = useState(false);
  
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-2 text-center">Projects</h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-10"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14 justify-items-center mx-auto md:w-3/4 ">
          {/* Project 1 */}
          <div className="project-card bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300">
            <div className="h-48 bg-gray-200 flex items-center justify-center">
               <video
                src="https://res.cloudinary.com/dqqnggodu/video/upload/v1768284564/Airbnb_cn26hn.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-auto  object-cover rounded-lg cursor-pointer shadow-lg hover:scale-105 transition-transform"
                onClick={() => setIsOpen(true)}
              />

                         {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="relative w-full max-w-3xl p-4">
            {/* Close Button */}
            <button
              className="absolute top-2 right-2 text-white text-2xl font-bold"
              onClick={() => setIsOpen(false)}
            >
              &times;
            </button>

            {/* Large Video */}
            <video
              src="https://res.cloudinary.com/dqqnggodu/video/upload/v1768284564/Airbnb_cn26hn.mp4"
              controls
              autoPlay
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      )}
              
              {/* <img
                src="./web1.png "
                alt=""
                className="w-full h-full object-cover"
              /> */}
           

            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xl font-bold text-gray-800">Wander-lust</h3>
                <span className="text-xs font-semibold bg-blue-100 text-blue-800 py-1 px-2 rounded">
                  Full Stack
                </span>
              </div>
              <p className="text-gray-600 mb-4">
                Wander-Lust is a fully functional E-Commerce Website i.e; Airbnb
                clone that allows users to explore and book unique travel
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  Node.js
                </span>
                <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  Express.js
                </span>
                <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  MongoDB
                </span>
                <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  REST APIs
                </span>
              </div>
              <div className="flex justify-between">
                <a
                  href="https://majorpr1.onrender.com/listings"
                  className="text-blue-600 hover:text-blue-800 font-medium hover:underline"
                >
                  View Demo
                </a>
                <a
                  href="https://github.com/Kky2004/MajorPr1"
                  className="text-blue-600 hover:text-blue-800 font-medium hover:underline"
                >
                  Source Code
                </a>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="project-card bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300">
            <div className=" h-48 bg-gray-200 flex items-center justify-center">
                            <video
                src="https://res.cloudinary.com/dqqnggodu/video/upload/v1768283365/LocalLink_ey12nz.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-auto  object-cover rounded-lg cursor-pointer shadow-lg hover:scale-105 transition-transform"
                onClick={() => setIsOpen1(true)}
              />
               {/* Modal Overlay */}
      {isOpen1 && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="relative w-full max-w-3xl p-4">
            {/* Close Button */}
            <button
              className="absolute top-2 right-2 text-white text-2xl font-bold"
              onClick={() => setIsOpen1(false)}
            >
              &times;
            </button>

            {/* Large Video */}
            <video
              src="https://res.cloudinary.com/dqqnggodu/video/upload/v1768284564/Airbnb_cn26hn.mp4"
              controls
              autoPlay
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      )}
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xl font-bold text-gray-800">
                  LocalLink
                </h3>
                <span className="text-xs font-semibold bg-green-100 text-green-800 py-1 px-2 rounded">
                  Full Stack
                </span>
              </div>
              <p className="text-gray-600 mb-4">
                LocalLink is an end-to-end web application that connects local service providers with consumers, enabling seamless discovery, booking, and communication. Built using the MERN stack, it focuses on usability, reliability, and real-world problem-solving.
              
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  React.js
                </span>
                <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  Node.js
                </span>
                <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  Express.js
                </span>
                <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  MongoDB
                </span>
                <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  REST APIs
                </span>
                 <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  Razorpay API
                </span>
                <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  GoogleMap API
                </span>
              </div>
              <div className="flex justify-between">
                <a
                  href="https://locallink-frontend.onrender.com"
                  className="text-blue-600 hover:text-blue-800 font-medium hover:underline"
                >
                  View Demo
                </a>
                <a
                  href="https://github.com/Kky2004/LocalLink.git"
                  className="text-blue-600 hover:text-blue-800 font-medium hover:underline"
                >
                  Source Code
                </a>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="project-card bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300">
            <div className="h-48 bg-gray-200 flex items-center justify-center">
             <img src="/image.png" alt="" className="object-contain"/>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xl font-bold text-gray-800">
                  Portfolio Website
                </h3>
                <span className="text-xs font-semibold bg-purple-100 text-purple-800 py-1 px-2 rounded">
                  Frontend
                </span>
              </div>
              <p className="text-gray-600 mb-4">
                My portfolio website is a personal showcase of projects, skills, and experience, designed to highlight my development capabilities and practical experience in software and web development.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  React.js
                </span>
                <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  Vite
                </span>
                <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  Tailwind Css
                </span>
              </div>
              <div className="flex justify-between">
                <a
                  href="#"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  View Demo
                </a>
                <a
                  href="#"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Source Code
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <a
            href="#"
            className=" bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors hidden"
          >
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
}
