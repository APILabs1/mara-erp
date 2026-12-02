import { createHashRouter } from "react-router";
import NotFoundPage from "../pages/404Page.tsx";
import Providers from "../Providers.tsx";

// Hash router: el build se sirve como archivos estáticos, sin reescrituras de servidor.
const router = createHashRouter([
  {
    path: "/",
    element: <Providers />,
    children: [
      {
        path: "/auth",
        lazy: async () => ({ Component: (await import("../pages/AuthPage.tsx")).AuthPage }),
      },
      {
        lazy: async () => ({ Component: (await import("./AuthProtectedRoute.tsx")).default }),
        children: [
          { index: true, lazy: async () => ({ Component: (await import("../pages/TableroPage.tsx")).default }) },
          { path: "/tareas/:tareaId", lazy: async () => ({ Component: (await import("../pages/TareaPage.tsx")).default }) },
          {
            path: "/tareas/:tareaId/permisos/:permisoId",
            lazy: async () => ({ Component: (await import("../pages/PermisoPage.tsx")).default }),
          },
          { path: "/tareas/:tareaId/opt", lazy: async () => ({ Component: (await import("../pages/OptPage.tsx")).default }) },
          { path: "/observaciones", lazy: async () => ({ Component: (await import("../pages/ObservacionesPage.tsx")).default }) },
        ],
      },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);

export default router;
