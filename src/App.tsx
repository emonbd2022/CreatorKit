import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Home, tools } from "@/pages/Home";
import { ToolPage } from "@/pages/ToolPage";
import { ScrollToTop } from "@/components/ScrollToTop";

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          {tools.map((tool) => (
            <Route
              key={tool.id}
              path={tool.href}
              element={
                <ToolPage
                  toolId={tool.id}
                  title={tool.title}
                  description={tool.description}
                  icon={tool.icon}
                  placeholder={tool.placeholder}
                  contextPlaceholder={tool.contextPlaceholder}
                />
              }
            />
          ))}
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}
