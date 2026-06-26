import React, { createContext, useContext, useReducer, useCallback, useEffect } from "react";

interface RouterState {
  currentPath: string;
  params: Record<string, string>;
}

type RouterAction =
  | { type: "NAVIGATE"; path: string; params?: Record<string, string> }
  | { type: "POP_STATE"; path: string; params?: Record<string, string> };

interface RouterContextType {
  currentPath: string;
  params: Record<string, string>;
  navigate: (path: string) => void;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

function matchRoute(path: string): { route: string; params: Record<string, string> } {
  const routes = [
    "/",
    "/prompts",
    "/prompts/:id",
    "/markdown/:id",
    "/models",
    "/resources",
    "/guides",
    "/use-cases",
  ];

  for (const route of routes) {
    const routeParts = route.split("/");
    const pathParts = path.split("/");

    if (routeParts.length !== pathParts.length) continue;

    const params: Record<string, string> = {};
    let match = true;

    for (let i = 0; i < routeParts.length; i++) {
      if (routeParts[i].startsWith(":")) {
        params[routeParts[i].slice(1)] = pathParts[i];
      } else if (routeParts[i] !== pathParts[i]) {
        match = false;
        break;
      }
    }

    if (match) return { route, params };
  }

  return { route: "/", params: {} };
}

function routerReducer(state: RouterState, action: RouterAction): RouterState {
  switch (action.type) {
    case "NAVIGATE":
      return { currentPath: action.path, params: action.params || {} };
    case "POP_STATE":
      return { currentPath: action.path, params: action.params || {} };
    default:
      return state;
  }
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const initialPath = typeof window !== "undefined"
    ? (window.location.hash.slice(1) || "/")
    : "/";
  const initialMatch = matchRoute(initialPath);

  const [state, dispatch] = useReducer(routerReducer, {
    currentPath: initialPath,
    params: initialMatch.params,
  });

  const navigate = useCallback((path: string) => {
    const { params } = matchRoute(path);
    window.location.hash = path;
    dispatch({ type: "NAVIGATE", path, params });
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const path = window.location.hash.slice(1) || "/";
      const { params } = matchRoute(path);
      dispatch({ type: "POP_STATE", path, params });
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <RouterContext.Provider value={{ currentPath: state.currentPath, params: state.params, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextType {
  const context = useContext(RouterContext);
  if (!context) throw new Error("useRouter must be used within a RouterProvider");
  return context;
}
