import { createBrowserRouter,RouterProvider } from "react-router-dom";
import FoodsPage from "./pages/Foods";
import DetailView from "./pages/DetailView";

const router = createBrowserRouter([
  { path: "/", element: <FoodsPage /> },
  { path: "/ingredients/:id", element: <DetailView /> }
]);

const App = () => {
  return <RouterProvider router={router} />;  
}


export default App;