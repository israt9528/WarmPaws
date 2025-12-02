import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import Signup from "../Pages/Signup";
import PrivateRoute from "./PrivateRoute";
import ServiceDetails from "../Components/ServiceDetails/ServiceDetails";
import MyProfile from "../Pages/MyProfile";
import ForgetPassword from "../Pages/ForgetPassword";
import Services from "../Pages/Services";
import ErrorPage from "../Pages/ErrorPage";
import Loading from "../Components/Loading/Loading";
import AboutUs from "../Pages/AboutUs";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch("/petCareService.json"),
        hydrateFallbackElement: <Loading></Loading>,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "signup",
        Component: Signup,
      },
      {
        path: "serviceDetails/:id",
        element: (
          <PrivateRoute>
            <ServiceDetails></ServiceDetails>
          </PrivateRoute>
        ),
        loader: () => fetch("/petCareService.json"),
        hydrateFallbackElement: <Loading></Loading>,
      },
      {
        path: "about-us",
        Component: AboutUs,
      },
      {
        path: "myProfile",
        Component: MyProfile,
      },
      {
        path: "forgetPassword",
        Component: ForgetPassword,
      },
      {
        path: "services",
        Component: Services,
        loader: () => fetch("/petCareService.json"),
        hydrateFallbackElement: <Loading></Loading>,
      },
      {
        path: "/*",
        Component: ErrorPage,
      },
    ],
  },
]);
