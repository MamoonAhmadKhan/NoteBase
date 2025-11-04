import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";
import NewNote from "./components/NewNote";
import Show from "./components/Show";
import Edit from "./components/Edit";

function App() {

  const appRouter = createBrowserRouter([
    {
      path: '/',
      element: <Home />
    },
    {
      path: '/new',
      element: <NewNote />
    },
    {
      path: '/:id',
      element: <Show />,
      children: [
        {
          index: true,
          element: <h1>Show</h1>
        },
        {
          path: 'edit',
          element: <Edit />
        }
      ]
    },
    {
      path: '*',
      element: <Home />
    }
  ]);

  return <RouterProvider router={appRouter} />
}

export default App
