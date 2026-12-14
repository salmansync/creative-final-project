import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import Cart from "./pages/Cart";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home routeView="shop" /> },
      { path: "new-in", element: <Home routeView="new-in" /> },
      { path: "collections", element: <Home routeView="collections" /> },
      { path: "sale", element: <Home routeView="sale" /> },
      { path: "journal", element: <Home routeView="journal" /> },
      { path: "cart", element: <Cart /> },
      { path: "*", element: <Home routeView="shop" /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
