import React, { use } from "react";
import { AuthContext } from "../Context/AuthContext";

const MyProfile = () => {
  const { user } = use(AuthContext);
  return <div></div>;
};

export default MyProfile;
