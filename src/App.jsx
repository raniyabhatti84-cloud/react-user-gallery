import React, { useEffect, useState } from "react";
import axios from "axios";
import { Route, Routes, Link } from "react-router-dom";

import Card from "./assets/components/Card";
import Footer from "./assets/components/Footer";

import "./index.css";

const App = () => {
  const users = [
    {
      name: "Ayesha Khan",
      city: "Lahore",
      age: 22,
      profession: "Web Developer",
      "profile-photo": "https://randomuser.me/api/portraits/women/12.jpg",
    },
    {
      name: "Bilal Ahmed",
      city: "Karachi",
      age: 27,
      profession: "Graphic Designer",
      "profile-photo": "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Zara Ali",
      city: "Islamabad",
      age: 24,
      profession: "UI/UX Designer",
      "profile-photo": "https://randomuser.me/api/portraits/women/45.jpg",
    },
    {
      name: "Hamza Malik",
      city: "Faisalabad",
      age: 29,
      profession: "Software Engineer",
      "profile-photo": "https://randomuser.me/api/portraits/men/18.jpg",
    },
    {
      name: "Hina Sheikh",
      city: "Rawalpindi",
      age: 23,
      profession: "Content Writer",
      "profile-photo": "https://randomuser.me/api/portraits/women/56.jpg",
    },
  ];

  const [data, setData] = useState([]);

  // Fix ESLint warning by defining async inside useEffect
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://picsum.photos/v2/list?page=2&limit=10"
        );
        setData(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between py-12 px-5 bg-black">
        <h1 className="text-2xl font-bold">CodeChef</h1>
        <div className="flex gap-8 items-center">
          <Link to="/Counter" className="hover:text-gray-400">
            Counter
          </Link>
          <Link to="/" className="hover:text-gray-400">
            Contacts
          </Link>
          <Link to="/" className="hover:text-gray-400">
            Services
          </Link>
          <Link to="/" className="hover:text-gray-400">
            About
          </Link>
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        {/* Main Page */}
        <Route
          path="/"
          element={
            <div className="p-10">
              {/* Users List */}
              <div className="flex flex-wrap gap-4 justify-center">
                {users.map((elem, idx) => (
                  <Card
                    key={idx}
                    user={elem.name}
                    city={elem.city}
                    age={elem.age}
                    profession={elem.profession}
                    photo={elem["profile-photo"]}
                  />
                ))}
              </div>

              {/* Picsum Images */}
              <div className="mt-10 flex flex-wrap gap-4 justify-center">
                {data.map((elem, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-100 text-black flex flex-col items-center rounded shadow p-2 w-64"
                  >
                    <img
                      className="h-40 w-full object-cover rounded"
                      src={elem.download_url}
                      alt={elem.author}
                    />
                    <h1 className="font-bold text-lg mt-2">{elem.author}</h1>
                  </div>
                ))}
              </div>
            </div>
          }
        />

        
      </Routes>

      <Footer />
    </div>
  );
};

export default App;