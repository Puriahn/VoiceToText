import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Root from "./Pages/Root";
import Login from "./Pages/Login/Login";
import MainPage from "./Components/MainPage";
import Archive from "./Pages/Archive/Archive";


const is_signtup=true
const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { path: "/", element: <MainPage/> },
      { path: "/login", element:is_signtup?<Login />:<MainPage/> },
      { path: "/Archive", element:is_signtup?<MainPage/>:<MainPage/> },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
