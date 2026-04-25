// src/routes/Router.jsx
import { createBrowserRouter, Navigate } from "react-router-dom";
import Root from "../layout/Root";
import Home from "../pages/Home";
import About from "../pages/About";
import AllServices from "../pages/AllServices";
import ServiceDetail from "../pages/ServiceDetail";
import BookingPage from "../pages/BookingPage";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Contact from "../pages/Contact";
import ProtectedRoute from "../pages/common/ProtectedRoute";
import DashboardLayout from "../pages/Dashboard/DashboardLayout";
import MyBookings from "../pages/Dashboard/MyBookings";
import Profile from "../pages/Dashboard/Profile";
import NotFound from "../pages/NotFound";
import ProviderDashboard from "../pages/Dashboard/ProviderDashboard";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "services", element: <AllServices /> },
      { path: "services/:id", element: <ServiceDetail /> },
      { path: "book/:id", element: <BookingPage /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "contact", element: <Contact /> },
      {
        path: "dashboard",
        element: <ProtectedRoute />,
        children: [
          { index: true, element: <Navigate to="my-bookings" replace /> },
          { path: "my-bookings", element: <MyBookings /> },
          { path: "profile", element: <Profile /> },
          { path: "providers", element: <ProviderDashboard /> },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
