import React, { use } from "react";
import { AuthContext } from "../Context/AuthContext";

const MyProfile = () => {
  const { user } = use(AuthContext);
  console.log(user);

  return (
    <div className="card my-10 p-10 shadow-2xl w-fit mx-auto">
      <img className="w-80 h-80 rounded" src={user.photoURL} alt="" />
      <h1 className="text-4xl font-bold mt-5">{user.displayName}</h1>
      <p className="text-xl font-medium my-3">{user.email}</p>
      <button className="btn mt-3">Update Profile</button>
    </div>
  );
};

export default MyProfile;
