import React from "react";
import { createBrowserRouter, createRoutesFromElements, RouterProvider } from "react-router-dom";
import routes from "./routes";

const router = createBrowserRouter(createRoutesFromElements(routes));

const App = () => <RouterProvider router={router} />;

export default App;
