import React, { use, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import toast, { Toaster } from "react-hot-toast";
import { Navigate } from "react-router";
import Loading from "../Components/Loading/Loading";

const MyProfile = () => {
  const { user, setUser, updateUser, loading } = use(AuthContext);
  const [update, setUpdate] = useState(false);

  if (loading) {
    return <Loading></Loading>;
  }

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
    <div className="py-10">
      {update ? (
        <div>
          <div className="card bg-[#faeee3] w-full max-w-sm shrink-0 shadow-2xl mx-auto my-30 p-5">
            <h1 className="text-[#4e312d]  text-5xl font-bold text-center">
              Update{" "}
              <span className="text-[#aa9997] text-2xl">
                your profile info!
              </span>
            </h1>

            <div className="card-body">
              <form onSubmit={handleProfileUpdate}>
                <fieldset className="fieldset">
                  <label className="label text-black">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    className="input"
                    placeholder="Enter your name"
                    required
                  />
                  <label className="label text-black">Photo URL</label>
                  <input
                    type="text"
                    name="photoURL"
                    className="input"
                    placeholder="Enter your photoURL"
                    required
                  />
                  <button className="btn mt-4 bg-[#4e312d]  text-white">
                    Update
                  </button>
                </fieldset>
              </form>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className="bg-[#faeee3] card mt-16 mb-10 p-10 shadow-2xl w-fit mx-auto">
            <img className="w-80 h-80 rounded" src={user.photoURL} alt="" />
            <h1 className="text-[#4e312d] text-4xl font-bold mt-5">
              {user.displayName}
            </h1>
            <p className="text-[#aa9997] text-xl font-medium my-3">
              {user.email}
            </p>
            <button
              onClick={() => setUpdate(true)}
              className="btn mt-3 bg-[#4e312d] text-white"
            >
              Update Profile
            </button>
          </div>
        </div>
      )}
      <Toaster></Toaster>
    </div>
  );
};

export default MyProfile;
