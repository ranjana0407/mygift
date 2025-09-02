// client/router.tsx
import { createBrowserRouter } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";

export const router = createBrowserRouter(
  [
    { path: "/", element: <Index /> },
    { path: "/admin/login", element: <Login /> },
    { path: "/admin", element: <Dashboard /> },
    { path: "*", element: <NotFound /> },
  ],
  {
    // 👇 yahi flags warnings ko silence karte hain
    future: {
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    },
  }
);
