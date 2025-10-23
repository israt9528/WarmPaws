import React, { use, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import toast, { Toaster } from "react-hot-toast";
import { Navigate } from "react-router";

const MyProfile = () => {
  const { user, setUser, updateUser } = use(AuthContext);
  const [update, setUpdate] = useState(false);

  if (!user) {
    return <Navigate to="/login"></Navigate>;
  }

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photoURL = e.target.photoURL.value;

    updateUser({ displayName: name, photoURL: photoURL })
      .then(() => {
        setUser({ ...user, displayName: name, photoURL: photoURL });
        setUpdate(false);
      })
      .catch((error) => {
        toast.error(error.errorMessage);
        setUser(user);
      });
  };

  return (
    <div>
      {update ? (
        <div>
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mx-auto my-30 p-5">
            <h1 className="text-5xl font-bold text-center">
              Update <span className="text-2xl">your profile info!</span>
            </h1>

            <div className="card-body">
              <form onSubmit={handleProfileUpdate}>
                <fieldset className="fieldset">
                  <label className="label">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    className="input"
                    placeholder="Enter your name"
                    required
                  />
                  <label className="label">Photo URL</label>
                  <input
                    type="text"
                    name="photoURL"
                    className="input"
                    placeholder="Enter your photoURL"
                    required
                  />
                  <button className="btn btn-neutral mt-4">Update</button>
                </fieldset>
              </form>
            </div>
          </div>
        </div>
      ) : (
        <div className="card my-10 p-10 shadow-2xl w-fit mx-auto">
          <img className="w-80 h-80 rounded" src={user.photoURL} alt="" />
          <h1 className="text-4xl font-bold mt-5">{user.displayName}</h1>
          <p className="text-xl font-medium my-3">{user.email}</p>
          <button onClick={() => setUpdate(true)} className="btn mt-3">
            Update Profile
          </button>
        </div>
      )}
      <Toaster></Toaster>
    </div>
  );
};

export default MyProfile;
