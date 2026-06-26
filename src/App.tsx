import React, { useMemo } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { SearchProvider } from "./context/SearchContext";
import { RouterProvider, useRouter } from "./context/RouterContext";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { PromptsPage } from "./pages/PromptsPage";
import { PromptDetailPage } from "./pages/PromptDetailPage";
import { ModelsPage } from "./pages/ModelsPage";
import { ResourcesPage } from "./pages/ResourcesPage";
import { GuidesPage } from "./pages/GuidesPage";
import { UseCasesPage } from "./pages/UseCasesPage";
import { MarkdownViewerPage } from "./pages/MarkdownViewerPage";

function RouteRenderer() {
  const { currentPath } = useRouter();

  const page = useMemo(() => {
    if (currentPath === "/") return <HomePage />;
    if (currentPath === "/prompts") return <PromptsPage />;
    if (currentPath.startsWith("/prompts/")) return <PromptDetailPage />;
    if (currentPath.startsWith("/markdown/")) return <MarkdownViewerPage />;
    if (currentPath === "/models") return <ModelsPage />;
    if (currentPath === "/resources") return <ResourcesPage />;
    if (currentPath === "/guides") return <GuidesPage />;
    if (currentPath === "/use-cases") return <UseCasesPage />;
    return <HomePage />;
  }, [currentPath]);

  return page;
}

export function App() {
  return (
    <ThemeProvider>
      <SearchProvider>
        <RouterProvider>
          <Layout>
            <RouteRenderer />
          </Layout>
        </RouterProvider>
      </SearchProvider>
    </ThemeProvider>
  );
}
