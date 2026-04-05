import React from "react";

const Card = ({ user, city, age, profession, photo }) => {
  return (
    <div className="bg-gray-800 p-4 rounded shadow w-60 text-center">
      <img
        src={photo}
        alt={user}
        className="h-32 w-32 rounded-full mx-auto object-cover"
      />
      <h2 className="font-bold text-xl mt-2">{user}</h2>
      <p>{city} - {age} yrs</p>
      <p>{profession}</p>
    </div>
  );
};

export default Card;