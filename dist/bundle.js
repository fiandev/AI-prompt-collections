// src/main.tsx
import { createRoot } from "react-dom/client";

// src/App.tsx
import { useMemo as useMemo6 } from "react";

// src/context/ThemeContext.tsx
import { createContext, useContext, useEffect as useEffect2, useCallback as useCallback2 } from "react";

// src/hooks/useLocalStorage.ts
import { useState, useEffect, useCallback } from "react";
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });
  const setValue = useCallback((value) => {
    setStoredValue((prev) => {
      const valueToStore = value instanceof Function ? value(prev) : value;
      try {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      } catch {}
      return valueToStore;
    });
  }, [key]);
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === key && e.newValue) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch {}
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [key]);
  return [storedValue, setValue];
}

// src/context/ThemeContext.tsx
import { jsxDEV } from "react/jsx-dev-runtime";
var ThemeContext = createContext(undefined);
function getInitialTheme() {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark")
      return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return "light";
}
function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage("theme", getInitialTheme());
  useEffect2(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  const toggleTheme = useCallback2(() => {
    setTheme((prev) => prev === "light" ? "dark" : "light");
  }, [setTheme]);
  return /* @__PURE__ */ jsxDEV(ThemeContext.Provider, {
    value: { theme, toggleTheme },
    children
  }, undefined, false, undefined, this);
}
function useTheme() {
  const context = useContext(ThemeContext);
  if (!context)
    throw new Error("useTheme must be used within a ThemeProvider");
  return context;
}

// src/context/SearchContext.tsx
import { createContext as createContext2, useContext as useContext2, useState as useState2, useMemo, useCallback as useCallback3 } from "react";
import { jsxDEV as jsxDEV2 } from "react/jsx-dev-runtime";
var SearchContext = createContext2(undefined);
function SearchProvider({ children }) {
  const [query, setQueryState] = useState2("");
  const [activeCategory, setActiveCategory] = useState2("all");
  const setQuery = useCallback3((q) => {
    setQueryState(q);
  }, []);
  const value = useMemo(() => ({ query, setQuery, activeCategory, setActiveCategory }), [query, setQuery, activeCategory, setActiveCategory]);
  return /* @__PURE__ */ jsxDEV2(SearchContext.Provider, {
    value,
    children
  }, undefined, false, undefined, this);
}
function useSearch() {
  const context = useContext2(SearchContext);
  if (!context)
    throw new Error("useSearch must be used within a SearchProvider");
  return context;
}

// src/context/RouterContext.tsx
import { createContext as createContext3, useContext as useContext3, useReducer, useCallback as useCallback4, useEffect as useEffect3 } from "react";
import { jsxDEV as jsxDEV3 } from "react/jsx-dev-runtime";
var RouterContext = createContext3(undefined);
function matchRoute(path) {
  const routes = [
    "/",
    "/prompts",
    "/prompts/:id",
    "/markdown/:id",
    "/models",
    "/resources",
    "/guides",
    "/use-cases"
  ];
  for (const route of routes) {
    const routeParts = route.split("/");
    const pathParts = path.split("/");
    if (routeParts.length !== pathParts.length)
      continue;
    const params = {};
    let match = true;
    for (let i = 0;i < routeParts.length; i++) {
      if (routeParts[i].startsWith(":")) {
        params[routeParts[i].slice(1)] = pathParts[i];
      } else if (routeParts[i] !== pathParts[i]) {
        match = false;
        break;
      }
    }
    if (match)
      return { route, params };
  }
  return { route: "/", params: {} };
}
function routerReducer(state, action) {
  switch (action.type) {
    case "NAVIGATE":
      return { currentPath: action.path, params: action.params || {} };
    case "POP_STATE":
      return { currentPath: action.path, params: action.params || {} };
    default:
      return state;
  }
}
function RouterProvider({ children }) {
  const initialPath = typeof window !== "undefined" ? window.location.hash.slice(1) || "/" : "/";
  const initialMatch = matchRoute(initialPath);
  const [state, dispatch] = useReducer(routerReducer, {
    currentPath: initialPath,
    params: initialMatch.params
  });
  const navigate = useCallback4((path) => {
    const { params } = matchRoute(path);
    window.location.hash = path;
    dispatch({ type: "NAVIGATE", path, params });
  }, []);
  useEffect3(() => {
    const handleHashChange = () => {
      const path = window.location.hash.slice(1) || "/";
      const { params } = matchRoute(path);
      dispatch({ type: "POP_STATE", path, params });
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);
  return /* @__PURE__ */ jsxDEV3(RouterContext.Provider, {
    value: { currentPath: state.currentPath, params: state.params, navigate },
    children
  }, undefined, false, undefined, this);
}
function useRouter() {
  const context = useContext3(RouterContext);
  if (!context)
    throw new Error("useRouter must be used within a RouterProvider");
  return context;
}

// src/components/Navbar.tsx
import { useState as useState3 } from "react";

// src/components/SearchBar.tsx
import { useRef, useEffect as useEffect4 } from "react";
import { jsxDEV as jsxDEV4 } from "react/jsx-dev-runtime";
function SearchBar() {
  const { query, setQuery } = useSearch();
  const inputRef = useRef(null);
  useEffect4(() => {
    const handleKeyDown = (e) => {
      if (e.key === "/" && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape" && document.activeElement === inputRef.current) {
        setQuery("");
        inputRef.current?.blur();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [setQuery]);
  return /* @__PURE__ */ jsxDEV4("div", {
    className: "search-bar",
    children: [
      /* @__PURE__ */ jsxDEV4("svg", {
        className: "search-icon",
        viewBox: "0 0 24 24",
        width: "18",
        height: "18",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        children: [
          /* @__PURE__ */ jsxDEV4("circle", {
            cx: "11",
            cy: "11",
            r: "8"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV4("path", {
            d: "m21 21-4.35-4.35"
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV4("input", {
        ref: inputRef,
        type: "text",
        className: "search-input",
        placeholder: "Search prompts, models, resources... (press /)",
        value: query,
        onChange: (e) => setQuery(e.target.value),
        "aria-label": "Search"
      }, undefined, false, undefined, this),
      query && /* @__PURE__ */ jsxDEV4("button", {
        className: "search-clear",
        onClick: () => setQuery(""),
        "aria-label": "Clear search",
        children: "×"
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}

// src/components/Navbar.tsx
import { jsxDEV as jsxDEV5, Fragment } from "react/jsx-dev-runtime";
function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { navigate } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState3(false);
  return /* @__PURE__ */ jsxDEV5("nav", {
    className: "navbar",
    children: [
      /* @__PURE__ */ jsxDEV5("div", {
        className: "navbar-inner",
        children: [
          /* @__PURE__ */ jsxDEV5("button", {
            className: "navbar-brand",
            onClick: () => navigate("/"),
            children: [
              /* @__PURE__ */ jsxDEV5("span", {
                className: "brand-icon",
                children: "★"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV5("span", {
                className: "brand-text",
                children: "AI Prompts"
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this),
          /* @__PURE__ */ jsxDEV5("div", {
            className: "navbar-search",
            children: /* @__PURE__ */ jsxDEV5(SearchBar, {}, undefined, false, undefined, this)
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV5("div", {
            className: "navbar-actions",
            children: [
              /* @__PURE__ */ jsxDEV5("button", {
                className: "theme-toggle",
                onClick: toggleTheme,
                "aria-label": `Switch to ${theme === "light" ? "dark" : "light"} mode`,
                title: `Switch to ${theme === "light" ? "dark" : "light"} mode`,
                children: theme === "light" ? /* @__PURE__ */ jsxDEV5("svg", {
                  viewBox: "0 0 24 24",
                  width: "20",
                  height: "20",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  children: /* @__PURE__ */ jsxDEV5("path", {
                    d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV5("svg", {
                  viewBox: "0 0 24 24",
                  width: "20",
                  height: "20",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  children: [
                    /* @__PURE__ */ jsxDEV5("circle", {
                      cx: "12",
                      cy: "12",
                      r: "5"
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV5("path", {
                      d: "M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV5("button", {
                className: "mobile-menu-btn",
                onClick: () => setMobileMenuOpen(!mobileMenuOpen),
                "aria-label": "Toggle menu",
                children: /* @__PURE__ */ jsxDEV5("svg", {
                  viewBox: "0 0 24 24",
                  width: "24",
                  height: "24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  children: mobileMenuOpen ? /* @__PURE__ */ jsxDEV5("path", {
                    d: "M18 6 6 18M6 6l12 12"
                  }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV5("path", {
                    d: "M3 12h18M3 6h18M3 18h18"
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this)
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this)
        ]
      }, undefined, true, undefined, this),
      mobileMenuOpen && /* @__PURE__ */ jsxDEV5("div", {
        className: "mobile-menu",
        children: [
          /* @__PURE__ */ jsxDEV5(SearchBar, {}, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV5(MobileNavLinks, {
            onNavigate: () => setMobileMenuOpen(false)
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
function MobileNavLinks({ onNavigate }) {
  const { navigate, currentPath } = useRouter();
  const links = [
    { path: "/", label: "Home" },
    { path: "/prompts", label: "Prompts" },
    { path: "/models", label: "Models" },
    { path: "/resources", label: "Resources" },
    { path: "/guides", label: "Guides" },
    { path: "/use-cases", label: "Use Cases" }
  ];
  return /* @__PURE__ */ jsxDEV5(Fragment, {
    children: links.map((link) => /* @__PURE__ */ jsxDEV5("button", {
      className: `mobile-nav-link ${currentPath === link.path ? "active" : ""}`,
      onClick: () => {
        navigate(link.path);
        onNavigate();
      },
      children: link.label
    }, link.path, false, undefined, this))
  }, undefined, false, undefined, this);
}

// src/components/Sidebar.tsx
import { useState as useState4 } from "react";
import { jsxDEV as jsxDEV6 } from "react/jsx-dev-runtime";
var navItems = [
  { path: "/", label: "Home", icon: "&#127968;" },
  { path: "/prompts", label: "Prompts", icon: "&#9997;" },
  { path: "/models", label: "Models", icon: "&#129302;" },
  { path: "/resources", label: "Resources", icon: "&#128218;" },
  { path: "/guides", label: "Guides", icon: "&#128161;" },
  { path: "/use-cases", label: "Use Cases", icon: "&#127912;" }
];
function Sidebar() {
  const { currentPath, navigate } = useRouter();
  const [collapsed, setCollapsed] = useState4(false);
  return /* @__PURE__ */ jsxDEV6("aside", {
    className: `sidebar ${collapsed ? "sidebar-collapsed" : ""}`,
    children: [
      /* @__PURE__ */ jsxDEV6("button", {
        className: "sidebar-toggle",
        onClick: () => setCollapsed(!collapsed),
        "aria-label": collapsed ? "Expand sidebar" : "Collapse sidebar",
        children: collapsed ? "❯" : "❮"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV6("nav", {
        className: "sidebar-nav",
        children: navItems.map((item) => /* @__PURE__ */ jsxDEV6("button", {
          className: `sidebar-link ${currentPath === item.path || item.path !== "/" && currentPath.startsWith(item.path) ? "active" : ""}`,
          onClick: () => navigate(item.path),
          title: item.label,
          children: [
            /* @__PURE__ */ jsxDEV6("span", {
              className: "sidebar-icon",
              dangerouslySetInnerHTML: { __html: item.icon }
            }, undefined, false, undefined, this),
            !collapsed && /* @__PURE__ */ jsxDEV6("span", {
              className: "sidebar-label",
              children: item.label
            }, undefined, false, undefined, this)
          ]
        }, item.path, true, undefined, this))
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}

// src/components/Footer.tsx
import { jsxDEV as jsxDEV7 } from "react/jsx-dev-runtime";
function Footer() {
  return /* @__PURE__ */ jsxDEV7("footer", {
    className: "footer",
    children: [
      /* @__PURE__ */ jsxDEV7("div", {
        className: "footer-inner",
        children: [
          /* @__PURE__ */ jsxDEV7("div", {
            className: "footer-section",
            children: [
              /* @__PURE__ */ jsxDEV7("h4", {
                children: "Resources"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV7("a", {
                href: "https://www.cliprise.app/",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "Cliprise"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV7("a", {
                href: "https://www.cliprise.app/learn",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "Learn"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV7("a", {
                href: "https://www.cliprise.app/models",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "Models"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV7("a", {
                href: "https://www.cliprise.app/pricing",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "Pricing"
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this),
          /* @__PURE__ */ jsxDEV7("div", {
            className: "footer-section",
            children: [
              /* @__PURE__ */ jsxDEV7("h4", {
                children: "Features"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV7("a", {
                href: "https://www.cliprise.app/features/ai-image-generator",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "AI Image Generator"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV7("a", {
                href: "https://www.cliprise.app/features/ai-art-generator",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "AI Art Generator"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV7("a", {
                href: "https://www.cliprise.app/features/pro-image-editor",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "Pro Image Editor"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV7("a", {
                href: "https://www.cliprise.app/features/ai-logo-generator",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "AI Logo Generator"
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this),
          /* @__PURE__ */ jsxDEV7("div", {
            className: "footer-section",
            children: [
              /* @__PURE__ */ jsxDEV7("h4", {
                children: "GitHub"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV7("a", {
                href: "https://github.com/cliprise/best-ai-image-generator-resources",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "Best AI Image Generator Resources"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV7("a", {
                href: "https://github.com/cliprise/awesome-gpt-image-2-prompts",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "GPT Image Prompts"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV7("a", {
                href: "https://github.com/cliprise/awesome-text-to-image-ai-prompts",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "Text-to-Image Prompts"
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV7("div", {
        className: "footer-bottom",
        children: /* @__PURE__ */ jsxDEV7("p", {
          children: [
            "This is an educational prompt and workflow resource. For real generation, editing, model access, and production workflows, visit ",
            /* @__PURE__ */ jsxDEV7("a", {
              href: "https://www.cliprise.app/",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "Cliprise"
            }, undefined, false, undefined, this),
            "."
          ]
        }, undefined, true, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}

// src/components/Layout.tsx
import { jsxDEV as jsxDEV8 } from "react/jsx-dev-runtime";
function Layout({ children }) {
  return /* @__PURE__ */ jsxDEV8("div", {
    className: "app-layout",
    children: [
      /* @__PURE__ */ jsxDEV8(Navbar, {}, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV8("div", {
        className: "app-body",
        children: [
          /* @__PURE__ */ jsxDEV8(Sidebar, {}, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV8("main", {
            className: "main-content",
            children: [
              children,
              /* @__PURE__ */ jsxDEV8(Footer, {}, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this)
        ]
      }, undefined, true, undefined, this)
    ]
  }, undefined, true, undefined, this);
}

// src/components/Tag.tsx
import { jsxDEV as jsxDEV9 } from "react/jsx-dev-runtime";
function Tag({ label, variant = "default", onClick }) {
  if (onClick) {
    return /* @__PURE__ */ jsxDEV9("button", {
      className: `tag tag-${variant} tag-clickable`,
      onClick,
      children: label
    }, undefined, false, undefined, this);
  }
  return /* @__PURE__ */ jsxDEV9("span", {
    className: `tag tag-${variant}`,
    children: label
  }, undefined, false, undefined, this);
}

// src/components/Card.tsx
import { jsxDEV as jsxDEV10, Fragment as Fragment2 } from "react/jsx-dev-runtime";
function Card({ title, description, tags, onClick, href, children, className = "" }) {
  const content = /* @__PURE__ */ jsxDEV10(Fragment2, {
    children: [
      /* @__PURE__ */ jsxDEV10("h3", {
        className: "card-title",
        children: title
      }, undefined, false, undefined, this),
      description && /* @__PURE__ */ jsxDEV10("p", {
        className: "card-description",
        children: description
      }, undefined, false, undefined, this),
      tags && tags.length > 0 && /* @__PURE__ */ jsxDEV10("div", {
        className: "card-tags",
        children: tags.map((tag) => /* @__PURE__ */ jsxDEV10(Tag, {
          label: tag
        }, tag, false, undefined, this))
      }, undefined, false, undefined, this),
      children
    ]
  }, undefined, true, undefined, this);
  if (href) {
    return /* @__PURE__ */ jsxDEV10("a", {
      href,
      target: "_blank",
      rel: "noopener noreferrer",
      className: `card card-link ${className}`,
      children: content
    }, undefined, false, undefined, this);
  }
  if (onClick) {
    return /* @__PURE__ */ jsxDEV10("button", {
      className: `card card-button ${className}`,
      onClick,
      children: content
    }, undefined, false, undefined, this);
  }
  return /* @__PURE__ */ jsxDEV10("div", {
    className: `card ${className}`,
    children: content
  }, undefined, false, undefined, this);
}

// src/components/LinkGrid.tsx
import { jsxDEV as jsxDEV11 } from "react/jsx-dev-runtime";
function LinkGrid({ items, columns = 3, onItemClick }) {
  return /* @__PURE__ */ jsxDEV11("div", {
    className: `link-grid link-grid-${columns}`,
    children: items.map((item) => onItemClick ? /* @__PURE__ */ jsxDEV11("button", {
      className: "link-grid-item",
      onClick: () => onItemClick(item),
      type: "button",
      role: "link",
      children: [
        /* @__PURE__ */ jsxDEV11("span", {
          className: "link-grid-title",
          children: item.title
        }, undefined, false, undefined, this),
        item.description && /* @__PURE__ */ jsxDEV11("span", {
          className: "link-grid-desc",
          children: item.description
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV11("span", {
          className: "link-grid-arrow",
          children: "→"
        }, undefined, false, undefined, this)
      ]
    }, item.id || item.url, true, undefined, this) : /* @__PURE__ */ jsxDEV11("a", {
      href: item.url,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "link-grid-item",
      children: [
        /* @__PURE__ */ jsxDEV11("span", {
          className: "link-grid-title",
          children: item.title
        }, undefined, false, undefined, this),
        item.description && /* @__PURE__ */ jsxDEV11("span", {
          className: "link-grid-desc",
          children: item.description
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV11("span", {
          className: "link-grid-arrow",
          children: "→"
        }, undefined, false, undefined, this)
      ]
    }, item.url, true, undefined, this))
  }, undefined, false, undefined, this);
}

// src/data/content.ts
var siteTitle = "Awesome AI Image Generator Prompts, Text-to-Image Workflows and AI Image Editing Guide";
var siteDescription = `A practical, SEO-friendly and creator-focused collection of **AI image generator prompts**, **text-to-image workflows**, **AI photo editor ideas**, **AI art prompts**, **AI logo generator workflows**, **AI profile picture prompts**, **AI product image prompts**, and **image editing checklists** for creators, marketers, designers, e-commerce sellers and agencies.

This repository is designed for people searching for better ways to create, edit and polish images with AI using terms like **creating AI images**, **AI image generator from text**, **text to image AI**, **AI photo editor**, **AI image editor**, **AI picture editor**, **free AI image editor**, **AI art generator**, **AI logo maker**, **AI realistic image generator**, **AI character image generator**, **AI profile picture generator**, and **AI image generation workflows**.`;
var disclaimer = `This is an educational prompt and workflow resource. It is not an official page of any third-party model provider. For real generation, editing, model access, credits, templates and production workflows, visit Cliprise.`;
var clipriseUrl = "https://www.cliprise.app/";
var quickLinks = [
  { goal: "Generate images with AI", label: "AI Image Generator", url: "https://www.cliprise.app/features/ai-image-generator" },
  { goal: "Create AI art", label: "AI Art Generator", url: "https://www.cliprise.app/features/ai-art-generator" },
  { goal: "Edit photos and generated images", label: "Pro Image Editor", url: "https://www.cliprise.app/features/pro-image-editor" },
  { goal: "Remove backgrounds", label: "AI Background Remover", url: "https://www.cliprise.app/features/ai-background-remover" },
  { goal: "Create logos and brand concepts", label: "AI Logo Generator", url: "https://www.cliprise.app/features/ai-logo-generator" },
  { goal: "Upscale images", label: "Universal Upscaler", url: "https://www.cliprise.app/features/universal-upscaler" },
  { goal: "Explore visual styles", label: "Styles", url: "https://www.cliprise.app/features/styles" },
  { goal: "Compare models", label: "Cliprise Models", url: "https://www.cliprise.app/models" },
  { goal: "Learn AI image workflows", label: "Cliprise Learn", url: "https://www.cliprise.app/learn" },
  { goal: "Try free creative utilities", label: "Cliprise Free Tools", url: "https://www.cliprise.app/free-tools" },
  { goal: "Check plans and credits", label: "Cliprise Pricing", url: "https://www.cliprise.app/pricing" }
];
var relatedGitHubResources = [
  { id: "best-ai-image-generator-resources", title: "Best AI image generator resources", url: "https://github.com/cliprise/best-ai-image-generator-resources", rawUrl: "https://raw.githubusercontent.com/cliprise/best-ai-image-generator-resources/main/README.md", description: "tested rankings, use-case fit, and editing paths for AI image generation." },
  { id: "awesome-gpt-image-2-prompts", title: "Awesome GPT Image 2 prompts", url: "https://github.com/cliprise/awesome-gpt-image-2-prompts", rawUrl: "https://raw.githubusercontent.com/cliprise/awesome-gpt-image-2-prompts/main/README.md", description: "OpenAI GPT Image style prompts, text, and layout-sensitive ideas." },
  { id: "awesome-nano-banana-pro-prompts", title: "Awesome Nano Banana Pro prompts", url: "https://github.com/cliprise/awesome-nano-banana-pro-prompts", rawUrl: "https://raw.githubusercontent.com/cliprise/awesome-nano-banana-pro-prompts/main/README.md", description: "Gemini 3 Pro Image class prompts, text, and layout-heavy use cases." },
  { id: "awesome-text-to-image-ai-prompts", title: "Awesome text-to-image AI prompts", url: "https://github.com/cliprise/awesome-text-to-image-ai-prompts", rawUrl: "https://raw.githubusercontent.com/cliprise/awesome-text-to-image-ai-prompts/main/README.md", description: "structured text-to-image briefs and SEO-aware prompt patterns." },
  { id: "awesome-ai-product-photography-prompts", title: "Awesome AI product photography prompts", url: "https://github.com/cliprise/awesome-ai-product-photography-prompts", rawUrl: "https://raw.githubusercontent.com/cliprise/awesome-ai-product-photography-prompts/main/README.md", description: "catalog, PDP, and marketplace still image prompt paths." }
];
var whatThisRepositoryIs = `This repository is a curated guide for people who want to create better images with AI.

It includes:

- text-to-image prompt formulas
- AI image generator prompt examples
- realistic image prompts
- AI art prompts
- product photo prompts
- e-commerce image workflows
- AI logo generator prompts
- profile picture and avatar prompts
- YouTube thumbnail prompt ideas
- background removal and editing workflows
- image upscaling checklists
- model selection notes
- responsible AI image generation guidelines
- links to relevant Cliprise feature, model, learn and workflow pages

The goal is not to collect random prompts. The goal is to help creators understand **why prompts work**, how to adapt them, and how to turn a single generated image into a usable creative asset.`;
var whyMoreThanPrompt = `Many beginners think AI image generation is simple:

\`\`\`
Make a beautiful image.
\`\`\`

That usually produces random results.

A stronger prompt gives the model a complete visual brief:

\`\`\`
A realistic product photo of a matte black ceramic coffee mug on a warm wooden table beside a window, soft morning light, shallow depth of field, subtle steam, natural shadows, premium lifestyle photography, clean background, no text, no logo, high detail.
\`\`\`

This works better because it defines:

- subject
- material
- environment
- lighting
- camera feel
- style
- composition
- restrictions
- intended use

A strong AI image workflow is not just "image making AI". It is a repeatable system for turning ideas into useful assets.`;
var promptFormula = `[Subject] in [environment], [composition], [lighting], [style], [camera/lens feel], [mood], [quality details], [restrictions].`;
var promptFormulaExample = `A realistic portrait of a startup founder working at a clean desk in a modern office, medium close-up composition, soft window light, natural skin tones, shallow depth of field, editorial business photography style, calm confident mood, high detail, no text, no extra fingers, no distorted face.`;
var visualBriefFormula = `Purpose: What is this image for?
Subject: What should be in the image?
Audience: Who will see it?
Format: Square, vertical, horizontal or wide?
Style: Realistic, cinematic, editorial, 3D, illustration, anime, flat design?
Lighting: Soft daylight, studio lighting, dramatic rim light, neon, golden hour?
Camera: Macro, close-up, wide angle, product shot, portrait, overhead?
Composition: Centered, rule of thirds, negative space, hero object, symmetrical?
Restrictions: No text, no logos, no extra people, no distorted hands, no warped geometry?
Next step: Use as final image, thumbnail, ad, product photo, video reference or design base?`;
var useCases = [
  "AI product images",
  "AI e-commerce photos",
  "AI art generation",
  "AI profile pictures",
  "AI avatars",
  "AI YouTube thumbnails",
  "AI podcast cover art",
  "AI album art",
  "AI social media images",
  "AI ad creatives",
  "AI logo concepts",
  "AI fashion photography",
  "AI real estate visuals",
  "AI interior design concepts",
  "AI architecture visualization",
  "AI background replacement",
  "AI image editing",
  "AI photo enhancement",
  "AI image upscaling",
  "AI print-on-demand designs",
  "AI images for video references",
  "AI image-to-video source frames"
];
var recommendedResources = {
  coreFeatures: [
    { title: "AI Image Generator", url: "https://www.cliprise.app/features/ai-image-generator" },
    { title: "AI Art Generator", url: "https://www.cliprise.app/features/ai-art-generator" },
    { title: "Pro Image Editor", url: "https://www.cliprise.app/features/pro-image-editor" },
    { title: "AI Background Remover", url: "https://www.cliprise.app/features/ai-background-remover" },
    { title: "AI Logo Generator", url: "https://www.cliprise.app/features/ai-logo-generator" },
    { title: "Universal Upscaler", url: "https://www.cliprise.app/features/universal-upscaler" },
    { title: "AI Video Generator", url: "https://www.cliprise.app/features/ai-video-generator" },
    { title: "Styles", url: "https://www.cliprise.app/features/styles" }
  ],
  startingGuides: [
    { title: "AI Image Generation 2026: 14+ Models, Photorealism, and Pro Workflows", url: "https://www.cliprise.app/learn/guides/getting-started/ai-image-generation-complete-guide-2026" },
    { title: "How to Create AI Images in 2026: Step-by-Step Guide for Beginners", url: "https://www.cliprise.app/learn/guides/getting-started/how-to-create-ai-images-complete-guide" },
    { title: "How to Make AI Art in 2026: Models, Styles, and What Works on Cliprise", url: "https://www.cliprise.app/learn/guides/getting-started/how-to-make-ai-art-complete-guide" },
    { title: "AI Art Maker 2026: Create Original AI Art on Cliprise", url: "https://www.cliprise.app/learn/guides/getting-started/ai-art-maker-complete-guide-2026" },
    { title: "AI Portrait & Headshot Generator 2026", url: "https://www.cliprise.app/learn/guides/getting-started/ai-portrait-headshot-generator-complete-guide-2026" },
    { title: "AI Background Remover 2026", url: "https://www.cliprise.app/learn/guides/getting-started/ai-background-remover-complete-guide-2026" },
    { title: "AI Logo Generator 2026", url: "https://www.cliprise.app/learn/guides/getting-started/ai-logo-generator-complete-guide-2026" },
    { title: "AI Thumbnail Generator 2026", url: "https://www.cliprise.app/learn/guides/getting-started/ai-thumbnail-generator-complete-guide-2026" },
    { title: "AI YouTube Thumbnail Generator 2026", url: "https://www.cliprise.app/learn/guides/getting-started/ai-youtube-thumbnail-generator-guide-2026" },
    { title: "How to Upscale AI Images", url: "https://www.cliprise.app/learn/guides/getting-started/how-to-upscale-image-ai-guide" }
  ],
  bestPractices: [
    { title: "AI Prompt Engineering 2026: Prompts That Actually Work", url: "https://www.cliprise.app/learn/guides/best-practices/ai-prompt-engineering-complete-guide-2026" },
    { title: "Advanced Prompt Engineering for Multi-Model Workflows", url: "https://www.cliprise.app/learn/guides/best-practices/advanced-prompt-engineering-for-multi-model-workflows" },
    { title: "Prompt Length Optimization", url: "https://www.cliprise.app/learn/guides/best-practices/prompt-length-optimization-short-vs-long-prompts" },
    { title: "Negative Prompts Guide", url: "https://www.cliprise.app/learn/guides/best-practices/negative-prompts-guide-fixing-common-ai-generation-mistakes" },
    { title: "Lighting Techniques", url: "https://www.cliprise.app/learn/guides/best-practices/lighting-prompt-engineering-techniques" },
    { title: "CFG Scale Guide", url: "https://www.cliprise.app/learn/guides/best-practices/cfg-scale-guide-control-ai-image-video-style" },
    { title: "Seed Values Explained", url: "https://www.cliprise.app/learn/guides/best-practices/seed-values-explained-reproducible-generation-brands" },
    { title: "Seeds & Consistency", url: "https://www.cliprise.app/learn/guides/best-practices/seeds-consistency" },
    { title: "Safety & Copyright Essentials", url: "https://www.cliprise.app/learn/guides/best-practices/safety-copyright" }
  ],
  modelGuides: [
    { title: "GPT Image 1.5 Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/gpt-image-1-5-complete-guide" },
    { title: "Google Imagen 4 Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/google-imagen-4-complete-guide-ultra-realistic-image-generation" },
    { title: "Nano Banana Pro Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/nano-banana-pro-complete-guide" },
    { title: "Nano Banana 2 Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/nano-banana-2-complete-guide-2026" },
    { title: "Seedream 5.0 Lite Tutorial", url: "https://www.cliprise.app/learn/guides/model-guides/seedream-5-0-lite-tutorial" },
    { title: "Seedream 4.5 Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/seedream-4-5-complete-guide" },
    { title: "Seedream 4.0 Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/seedream-4-0-complete-guide" },
    { title: "Flux Kontext Guide", url: "https://www.cliprise.app/learn/guides/model-guides/flux-kontext-complete-guide-image-editing-2026" },
    { title: "Qwen Image Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/qwen-image-complete-guide" },
    { title: "Qwen Image Edit Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/qwen-image-edit-complete-guide" },
    { title: "Ideogram Character Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/ideogram-character-complete-guide" },
    { title: "Ideogram Reframe Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/ideogram-reframe-complete-guide" },
    { title: "Recraft Remove Background Guide", url: "https://www.cliprise.app/learn/guides/model-guides/recraft-remove-background-complete-guide" },
    { title: "Recraft Crisp Upscale Guide", url: "https://www.cliprise.app/learn/guides/model-guides/recraft-crisp-upscale-complete-guide" },
    { title: "Topaz Image Upscale Guide", url: "https://www.cliprise.app/learn/guides/advanced/topaz-image-upscale-guide" }
  ],
  comparisons: [
    { title: "Best AI Image Generator 2026", url: "https://www.cliprise.app/learn/comparisons/features/best-ai-image-generator-2026-tested-ranked" },
    { title: "Best AI Video Generator 2026", url: "https://www.cliprise.app/learn/comparisons/features/best-ai-video-generator-2026-complete-comparison" },
    { title: "Flux 2 vs Midjourney vs Imagen 4", url: "https://www.cliprise.app/learn/comparisons/models/flux-2-vs-midjourney-vs-imagen-4-comparison-2026" },
    { title: "Nano Banana 2 vs Imagen 4 vs Flux 2", url: "https://www.cliprise.app/learn/comparisons/models/nano-banana-2-vs-imagen-4-vs-flux-2-image-model-comparison-2026" },
    { title: "Gemini 3 Pro vs Imagen 4", url: "https://www.cliprise.app/learn/comparisons/models/gemini-3-pro-vs-imagen-4" },
    { title: "Flux 2 Pro vs Midjourney", url: "https://www.cliprise.app/learn/comparisons/models/flux-2-pro-vs-midjourney-photorealism-battle-2026" },
    { title: "Seedream vs Midjourney", url: "https://www.cliprise.app/learn/comparisons/models/seedream-vs-midjourney-budget-ai-image-generator-showdown" },
    { title: "Qwen vs Nano Banana", url: "https://www.cliprise.app/learn/comparisons/models/qwen-vs-nano-banana-budget-image-generation-models-on-cliprise" },
    { title: "Topaz Image Upscale vs Recraft Crisp Upscale", url: "https://www.cliprise.app/learn/comparisons/models/topaz-image-vs-recraft-crisp-upscale" }
  ],
  workflowGuides: [
    { title: "AI E-commerce Product Photos", url: "https://www.cliprise.app/learn/guides/getting-started/ai-ecommerce-photos-complete-guide-2026" },
    { title: "AI Product Photos for E-commerce", url: "https://www.cliprise.app/learn/guides/getting-started/ai-product-photos-ecommerce-complete-guide" },
    { title: "AI Product Photography Workflow", url: "https://www.cliprise.app/learn/workflows/ecommerce/ai-product-photography-complete-guide" },
    { title: "Restaurant Menu Photography", url: "https://www.cliprise.app/learn/workflows/ecommerce/restaurant-menu-photography-ai-generated-food-images-sell" },
    { title: "AI Fashion Photography Workflows", url: "https://www.cliprise.app/learn/workflows/ecommerce/ai-fashion-photography-workflows" },
    { title: "AI T-Shirt Design Workflow", url: "https://www.cliprise.app/learn/workflows/ecommerce/ai-tshirt-design-workflow-upload-ready-file" },
    { title: "AI Art for Print-on-Demand", url: "https://www.cliprise.app/learn/workflows/ecommerce/ai-art-print-on-demand-etsy-redbubble-workflow" },
    { title: "Seasonal POD Design Workflow", url: "https://www.cliprise.app/learn/workflows/ecommerce/seasonal-pod-design-workflow-50-designs-weekend" },
    { title: "AI Album Art Workflow", url: "https://www.cliprise.app/learn/workflows/marketing/ai-album-art-midjourney-flux-ideogram-workflow" },
    { title: "Podcast Creators: AI Thumbnail Generation Strategy", url: "https://www.cliprise.app/learn/workflows/marketing/podcast-creators-ai-thumbnail-generation-strategy" },
    { title: "YouTube Thumbnail Workflow", url: "https://www.cliprise.app/learn/workflows/marketing/youtube-thumbnail-workflow" },
    { title: "Architecture AI Workflow", url: "https://www.cliprise.app/learn/workflows/professional/architecture-visualization-ai-sketch-photorealistic-render" },
    { title: "Interior Design AI Workflow", url: "https://www.cliprise.app/learn/workflows/professional/interior-design-ai-workflow-transform-spaces-minutes" }
  ]
};
var imageModels = [
  { name: "GPT Image 1.5", url: "https://www.cliprise.app/models/gpt-image-1-5" },
  { name: "4o Image", url: "https://www.cliprise.app/models/4o-image" },
  { name: "Google Imagen 4", url: "https://www.cliprise.app/models/google-imagen-4" },
  { name: "Nano Banana", url: "https://www.cliprise.app/models/nano-banana" },
  { name: "Nano Banana 2", url: "https://www.cliprise.app/models/nano-banana-2" },
  { name: "Nano Banana Pro", url: "https://www.cliprise.app/models/nano-banana-pro" },
  { name: "Seedream 3.0", url: "https://www.cliprise.app/models/seedream-3-0" },
  { name: "Seedream 4.0", url: "https://www.cliprise.app/models/seedream-4-0" },
  { name: "Seedream 4.5", url: "https://www.cliprise.app/models/seedream-4-5" },
  { name: "Seedream 5.0 Lite", url: "https://www.cliprise.app/models/seedream-5-0-lite" },
  { name: "Flux 2", url: "https://www.cliprise.app/models/flux-2" },
  { name: "Flux Kontext", url: "https://www.cliprise.app/models/flux-kontext" },
  { name: "Midjourney", url: "https://www.cliprise.app/models/midjourney" },
  { name: "Qwen Image", url: "https://www.cliprise.app/models/qwen-image" },
  { name: "Qwen Image Edit", url: "https://www.cliprise.app/models/qwen-image-edit" },
  { name: "Ideogram v3", url: "https://www.cliprise.app/models/ideogram-v3" },
  { name: "Ideogram Character", url: "https://www.cliprise.app/models/ideogram-character" },
  { name: "Ideogram Reframe", url: "https://www.cliprise.app/models/ideogram-reframe" },
  { name: "Recraft Remove BG", url: "https://www.cliprise.app/models/recraft-remove-bg" },
  { name: "Recraft Crisp Upscale", url: "https://www.cliprise.app/models/recraft-crisp-upscale" },
  { name: "Topaz Image Upscale", url: "https://www.cliprise.app/models/topaz-image-upscale" },
  { name: "Grok Imagine", url: "https://www.cliprise.app/models/grok-imagine" },
  { name: "Luma Modify", url: "https://www.cliprise.app/models/luma-modify" }
];
var videoModels = [
  { name: "AI Video Generator", url: "https://www.cliprise.app/features/ai-video-generator" },
  { name: "Seedance 2.0", url: "https://www.cliprise.app/models/seedance-2-0" },
  { name: "Sora 2", url: "https://www.cliprise.app/models/sora-2" },
  { name: "Veo 3.1 Fast", url: "https://www.cliprise.app/models/veo-3-1-fast" },
  { name: "Veo 3.1 Quality", url: "https://www.cliprise.app/models/veo-3-1-quality" },
  { name: "Kling 3.0", url: "https://www.cliprise.app/models/kling-3-0" },
  { name: "Runway Gen-4 Turbo", url: "https://www.cliprise.app/models/runway-gen4-turbo" },
  { name: "Wan 2.6", url: "https://www.cliprise.app/models/wan-2-6" }
];
var promptLibrary = [
  {
    id: "realistic-product-photo",
    title: "Realistic product photo prompt",
    prompt: "A realistic studio product photo of a matte black wireless headphone case standing upright on a dark reflective surface, soft rim lighting, subtle blue highlights, shallow depth of field, premium technology commercial style, clean background, high detail, no text, no extra objects, no distorted logo.",
    bestFor: [
      "e-commerce product images",
      "product launch graphics",
      "social ad creatives",
      "landing page visuals"
    ],
    relatedResources: [
      { title: "AI Product Photos 2026", url: "https://www.cliprise.app/learn/guides/getting-started/ai-product-photos-ecommerce-complete-guide" },
      { title: "AI E-commerce Product Photos", url: "https://www.cliprise.app/learn/guides/getting-started/ai-ecommerce-photos-complete-guide-2026" },
      { title: "AI Product Photography Workflow", url: "https://www.cliprise.app/learn/workflows/ecommerce/ai-product-photography-complete-guide" }
    ]
  },
  {
    id: "text-to-image-portrait",
    title: "Text to image AI portrait prompt",
    prompt: "A realistic editorial portrait of a confident creative professional in a modern studio, medium close-up composition, soft daylight, natural skin texture, shallow depth of field, clean neutral background, premium magazine photography style, calm expression, high detail, no text, no extra fingers, no face distortion.",
    bestFor: [
      "profile pictures",
      "founder images",
      "creative portfolio visuals",
      "professional portraits"
    ],
    relatedResources: [
      { title: "AI Portrait & Headshot Generator", url: "https://www.cliprise.app/learn/guides/getting-started/ai-portrait-headshot-generator-complete-guide-2026" },
      { title: "AI Avatar Generator", url: "https://www.cliprise.app/learn/guides/getting-started/ai-avatar-generator-complete-guide-2026" },
      { title: "Ideogram Character", url: "https://www.cliprise.app/models/ideogram-character" }
    ]
  },
  {
    id: "fantasy-scene",
    title: "AI art generator fantasy scene prompt",
    prompt: "A detailed fantasy landscape with a glowing ancient tree in the center of a misty valley, soft moonlight, floating particles, cinematic composition, rich atmospheric depth, painterly realism, elegant color palette, magical but grounded mood, high detail, no text, no modern objects, no characters.",
    bestFor: [
      "concept art",
      "book covers",
      "game moodboards",
      "fantasy worldbuilding"
    ],
    relatedResources: [
      { title: "AI Art Generator", url: "https://www.cliprise.app/features/ai-art-generator" },
      { title: "AI Art Maker 2026", url: "https://www.cliprise.app/learn/guides/getting-started/ai-art-maker-complete-guide-2026" },
      { title: "How to Make AI Art", url: "https://www.cliprise.app/learn/guides/getting-started/how-to-make-ai-art-complete-guide" }
    ]
  },
  {
    id: "logo-concept",
    title: "AI logo generator concept prompt",
    prompt: "A clean modern logo concept for a sustainable coffee brand, simple geometric icon combining a coffee bean and a leaf, flat vector style, balanced negative space, premium minimal design, black and warm green color palette, centered composition, no gradients, no photorealistic elements, no background scene.",
    bestFor: [
      "brand identity brainstorming",
      "logo concept exploration",
      "startup visual identity",
      "agency pitches"
    ],
    relatedResources: [
      { title: "AI Logo Generator", url: "https://www.cliprise.app/features/ai-logo-generator" },
      { title: "AI Logo Generator 2026", url: "https://www.cliprise.app/learn/guides/getting-started/ai-logo-generator-complete-guide-2026" }
    ]
  }
];
var useCaseIntro = `AI image generation is useful when you need visual ideas, fast iterations, creative assets, campaign concepts or production-ready images.`;

// src/pages/HomePage.tsx
import { jsxDEV as jsxDEV12 } from "react/jsx-dev-runtime";
function HomePage() {
  const { navigate } = useRouter();
  return /* @__PURE__ */ jsxDEV12("div", {
    className: "page home-page",
    children: [
      /* @__PURE__ */ jsxDEV12("section", {
        className: "hero",
        children: [
          /* @__PURE__ */ jsxDEV12("h1", {
            className: "hero-title",
            children: siteTitle
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV12("div", {
            className: "hero-description",
            children: [
              /* @__PURE__ */ jsxDEV12("p", {
                children: siteDescription.split(`

`)[0]
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV12("p", {
                children: siteDescription.split(`

`)[1]
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this),
          /* @__PURE__ */ jsxDEV12("div", {
            className: "hero-disclaimer",
            children: /* @__PURE__ */ jsxDEV12("p", {
              children: [
                disclaimer,
                " ",
                /* @__PURE__ */ jsxDEV12("a", {
                  href: clipriseUrl,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  children: "Visit Cliprise"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV12("div", {
            className: "hero-actions",
            children: [
              /* @__PURE__ */ jsxDEV12("button", {
                className: "btn btn-primary",
                onClick: () => navigate("/prompts"),
                children: "Browse Prompts"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV12("button", {
                className: "btn btn-secondary",
                onClick: () => navigate("/guides"),
                children: "Learn the Formula"
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV12("section", {
        className: "section",
        children: [
          /* @__PURE__ */ jsxDEV12("h2", {
            className: "section-title",
            children: "Quick Links"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV12("div", {
            className: "quick-links-grid",
            children: quickLinks.map((link) => /* @__PURE__ */ jsxDEV12("a", {
              href: link.url,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "quick-link-card",
              children: [
                /* @__PURE__ */ jsxDEV12("span", {
                  className: "quick-link-goal",
                  children: link.goal
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV12("span", {
                  className: "quick-link-label",
                  children: [
                    link.label,
                    " →"
                  ]
                }, undefined, true, undefined, this)
              ]
            }, link.url, true, undefined, this))
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV12("section", {
        className: "section",
        children: [
          /* @__PURE__ */ jsxDEV12("h2", {
            className: "section-title",
            children: "Featured Prompts"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV12("div", {
            className: "card-grid",
            children: promptLibrary.map((prompt) => /* @__PURE__ */ jsxDEV12(Card, {
              title: prompt.title,
              description: prompt.prompt.slice(0, 120) + "...",
              tags: prompt.bestFor.slice(0, 3),
              onClick: () => navigate(`/prompts/${prompt.id}`)
            }, prompt.id, false, undefined, this))
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV12("section", {
        className: "section",
        children: [
          /* @__PURE__ */ jsxDEV12("h2", {
            className: "section-title",
            children: "What This Collection Is"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV12("div", {
            className: "content-block",
            children: whatThisRepositoryIs.split(`
`).map((line, i) => {
              if (line.startsWith("- ")) {
                return /* @__PURE__ */ jsxDEV12("li", {
                  children: line.slice(2)
                }, i, false, undefined, this);
              }
              if (line.trim() === "")
                return null;
              return /* @__PURE__ */ jsxDEV12("p", {
                children: line
              }, i, false, undefined, this);
            })
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV12("section", {
        className: "section",
        children: [
          /* @__PURE__ */ jsxDEV12("h2", {
            className: "section-title",
            children: "Related GitHub Resources"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV12(LinkGrid, {
            items: relatedGitHubResources.map((r) => ({
              id: r.id,
              title: r.title,
              url: r.url,
              description: r.description
            })),
            columns: 2,
            onItemClick: (item) => navigate(`/markdown/${item.id}`)
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this)
    ]
  }, undefined, true, undefined, this);
}

// src/pages/PromptsPage.tsx
import { useState as useState7, useCallback as useCallback7 } from "react";

// src/hooks/useCopyToClipboard.ts
import { useState as useState5, useCallback as useCallback5, useRef as useRef2 } from "react";
function useCopyToClipboard() {
  const [state, setState] = useState5({ copied: false, error: null });
  const timeoutRef = useRef2(null);
  const copy = useCallback5(async (text) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    try {
      await navigator.clipboard.writeText(text);
      setState({ copied: true, error: null });
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        setState({ copied: true, error: null });
      } catch (err) {
        setState({ copied: false, error: "Failed to copy" });
      }
    }
    timeoutRef.current = setTimeout(() => {
      setState({ copied: false, error: null });
    }, 2000);
  }, []);
  return [state, copy];
}

// src/components/CodeBlock.tsx
import { jsxDEV as jsxDEV13 } from "react/jsx-dev-runtime";
function CodeBlock({ code, language = "text" }) {
  const [copyState, copy] = useCopyToClipboard();
  return /* @__PURE__ */ jsxDEV13("div", {
    className: "code-block",
    children: [
      /* @__PURE__ */ jsxDEV13("div", {
        className: "code-block-header",
        children: [
          /* @__PURE__ */ jsxDEV13("span", {
            className: "code-block-lang",
            children: language
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV13("button", {
            className: "code-block-copy",
            onClick: () => copy(code),
            "aria-label": "Copy to clipboard",
            children: copyState.copied ? /* @__PURE__ */ jsxDEV13("span", {
              className: "copy-success",
              children: "Copied!"
            }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV13("span", {
              children: "Copy"
            }, undefined, false, undefined, this)
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV13("pre", {
        className: "code-block-content",
        children: /* @__PURE__ */ jsxDEV13("code", {
          children: code
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}

// src/components/Modal.tsx
import { useEffect as useEffect5, useCallback as useCallback6, useRef as useRef3 } from "react";
import { jsxDEV as jsxDEV14 } from "react/jsx-dev-runtime";
function Modal({ isOpen, onClose, title, children }) {
  const overlayRef = useRef3(null);
  const handleKeyDown = useCallback6((e) => {
    if (e.key === "Escape")
      onClose();
  }, [onClose]);
  useEffect5(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);
  if (!isOpen)
    return null;
  return /* @__PURE__ */ jsxDEV14("div", {
    className: "modal-overlay",
    ref: overlayRef,
    onClick: (e) => {
      if (e.target === overlayRef.current)
        onClose();
    },
    children: /* @__PURE__ */ jsxDEV14("div", {
      className: "modal-content",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "modal-title",
      children: [
        /* @__PURE__ */ jsxDEV14("div", {
          className: "modal-header",
          children: [
            /* @__PURE__ */ jsxDEV14("h2", {
              id: "modal-title",
              className: "modal-title",
              children: title
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV14("button", {
              className: "modal-close",
              onClick: onClose,
              "aria-label": "Close modal",
              children: "×"
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV14("div", {
          className: "modal-body",
          children
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this)
  }, undefined, false, undefined, this);
}

// src/hooks/useFilteredContent.ts
import { useMemo as useMemo2 } from "react";

// src/hooks/useDebounce.ts
import { useState as useState6, useEffect as useEffect6 } from "react";
function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState6(value);
  useEffect6(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);
  return debouncedValue;
}

// src/hooks/useFilteredContent.ts
function useFilteredContent(items, searchFields) {
  const { query } = useSearch();
  const debouncedQuery = useDebounce(query, 200);
  return useMemo2(() => {
    if (!debouncedQuery.trim())
      return items;
    const lowerQuery = debouncedQuery.toLowerCase();
    return items.filter((item) => searchFields(item).some((field) => field.toLowerCase().includes(lowerQuery)));
  }, [items, debouncedQuery, searchFields]);
}

// src/pages/PromptsPage.tsx
import { jsxDEV as jsxDEV15 } from "react/jsx-dev-runtime";
function PromptsPage() {
  const { navigate } = useRouter();
  const [expandedId, setExpandedId] = useState7(null);
  const [modalPrompt, setModalPrompt] = useState7(null);
  const searchFields = useCallback7((item) => [item.title, item.prompt, ...item.bestFor], []);
  const filteredPrompts = useFilteredContent(promptLibrary, searchFields);
  return /* @__PURE__ */ jsxDEV15("div", {
    className: "page prompts-page",
    children: [
      /* @__PURE__ */ jsxDEV15("h1", {
        className: "page-title",
        children: "Prompt Library"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV15("p", {
        className: "page-subtitle",
        children: "Curated AI image generation prompts. Click to expand, copy, or view details."
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV15("div", {
        className: "prompts-list",
        children: filteredPrompts.map((prompt) => /* @__PURE__ */ jsxDEV15("div", {
          className: "prompt-card",
          children: [
            /* @__PURE__ */ jsxDEV15("div", {
              className: "prompt-card-header",
              children: [
                /* @__PURE__ */ jsxDEV15("h3", {
                  className: "prompt-card-title",
                  children: prompt.title
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV15("div", {
                  className: "prompt-card-actions",
                  children: [
                    /* @__PURE__ */ jsxDEV15("button", {
                      className: "btn btn-sm btn-secondary",
                      onClick: () => setExpandedId(expandedId === prompt.id ? null : prompt.id),
                      children: expandedId === prompt.id ? "Collapse" : "Expand"
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV15("button", {
                      className: "btn btn-sm btn-primary",
                      onClick: () => setModalPrompt(prompt),
                      children: "Quick View"
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV15("button", {
                      className: "btn btn-sm btn-primary",
                      onClick: () => navigate(`/prompts/${prompt.id}`),
                      children: "Details"
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            expandedId === prompt.id && /* @__PURE__ */ jsxDEV15("div", {
              className: "prompt-card-body",
              children: [
                /* @__PURE__ */ jsxDEV15(CodeBlock, {
                  code: prompt.prompt
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV15("div", {
                  className: "prompt-card-tags",
                  children: [
                    /* @__PURE__ */ jsxDEV15("strong", {
                      children: "Best for:"
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV15("div", {
                      className: "tags-row",
                      children: prompt.bestFor.map((tag) => /* @__PURE__ */ jsxDEV15(Tag, {
                        label: tag,
                        variant: "primary"
                      }, tag, false, undefined, this))
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            expandedId !== prompt.id && /* @__PURE__ */ jsxDEV15("p", {
              className: "prompt-card-preview",
              children: [
                prompt.prompt.slice(0, 150),
                "..."
              ]
            }, undefined, true, undefined, this)
          ]
        }, prompt.id, true, undefined, this))
      }, undefined, false, undefined, this),
      filteredPrompts.length === 0 && /* @__PURE__ */ jsxDEV15("div", {
        className: "empty-state",
        children: /* @__PURE__ */ jsxDEV15("p", {
          children: "No prompts match your search. Try different keywords."
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV15(Modal, {
        isOpen: modalPrompt !== null,
        onClose: () => setModalPrompt(null),
        title: modalPrompt?.title ?? "",
        children: modalPrompt && /* @__PURE__ */ jsxDEV15("div", {
          className: "modal-prompt-detail",
          children: [
            /* @__PURE__ */ jsxDEV15(CodeBlock, {
              code: modalPrompt.prompt
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV15("div", {
              className: "prompt-card-tags",
              style: { marginTop: "1rem" },
              children: [
                /* @__PURE__ */ jsxDEV15("strong", {
                  children: "Best for:"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV15("div", {
                  className: "tags-row",
                  children: modalPrompt.bestFor.map((tag) => /* @__PURE__ */ jsxDEV15(Tag, {
                    label: tag,
                    variant: "primary"
                  }, tag, false, undefined, this))
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV15("button", {
              className: "btn btn-primary",
              style: { marginTop: "1rem" },
              onClick: () => {
                setModalPrompt(null);
                navigate(`/prompts/${modalPrompt.id}`);
              },
              children: "View Full Details"
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}

// src/pages/PromptDetailPage.tsx
import { jsxDEV as jsxDEV16 } from "react/jsx-dev-runtime";
function PromptDetailPage() {
  const { params, navigate } = useRouter();
  const prompt = promptLibrary.find((p) => p.id === params.id);
  if (!prompt) {
    return /* @__PURE__ */ jsxDEV16("div", {
      className: "page",
      children: [
        /* @__PURE__ */ jsxDEV16("h1", {
          children: "Prompt Not Found"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV16("p", {
          children: "The prompt you are looking for does not exist."
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV16("button", {
          className: "btn btn-primary",
          onClick: () => navigate("/prompts"),
          children: "Back to Prompts"
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  return /* @__PURE__ */ jsxDEV16("div", {
    className: "page prompt-detail-page",
    children: [
      /* @__PURE__ */ jsxDEV16("button", {
        className: "btn btn-ghost back-btn",
        onClick: () => navigate("/prompts"),
        children: "← Back to Prompts"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV16("h1", {
        className: "page-title",
        children: prompt.title
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV16("section", {
        className: "section",
        children: [
          /* @__PURE__ */ jsxDEV16("h2", {
            children: "Prompt"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV16(CodeBlock, {
            code: prompt.prompt
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV16("section", {
        className: "section",
        children: [
          /* @__PURE__ */ jsxDEV16("h2", {
            children: "Best For"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV16("div", {
            className: "tags-row",
            children: prompt.bestFor.map((tag) => /* @__PURE__ */ jsxDEV16(Tag, {
              label: tag,
              variant: "primary"
            }, tag, false, undefined, this))
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV16("section", {
        className: "section",
        children: [
          /* @__PURE__ */ jsxDEV16("h2", {
            children: "Related Resources"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV16(LinkGrid, {
            items: prompt.relatedResources,
            columns: 2
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this)
    ]
  }, undefined, true, undefined, this);
}

// src/pages/ModelsPage.tsx
import { useState as useState8, useCallback as useCallback8 } from "react";
import { jsxDEV as jsxDEV17 } from "react/jsx-dev-runtime";
function ModelsPage() {
  const [activeTab, setActiveTab] = useState8("image");
  const searchFields = useCallback8((item) => [item.name], []);
  const filteredImageModels = useFilteredContent(imageModels, searchFields);
  const filteredVideoModels = useFilteredContent(videoModels, searchFields);
  const models = activeTab === "image" ? filteredImageModels : filteredVideoModels;
  return /* @__PURE__ */ jsxDEV17("div", {
    className: "page models-page",
    children: [
      /* @__PURE__ */ jsxDEV17("h1", {
        className: "page-title",
        children: "AI Models"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV17("p", {
        className: "page-subtitle",
        children: "Explore image generation, editing, and video models available on Cliprise."
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV17("div", {
        className: "tabs",
        children: [
          /* @__PURE__ */ jsxDEV17("button", {
            className: `tab ${activeTab === "image" ? "tab-active" : ""}`,
            onClick: () => setActiveTab("image"),
            children: [
              "Image Models (",
              filteredImageModels.length,
              ")"
            ]
          }, undefined, true, undefined, this),
          /* @__PURE__ */ jsxDEV17("button", {
            className: `tab ${activeTab === "video" ? "tab-active" : ""}`,
            onClick: () => setActiveTab("video"),
            children: [
              "Video Models (",
              filteredVideoModels.length,
              ")"
            ]
          }, undefined, true, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV17("div", {
        className: "card-grid",
        children: models.map((model) => /* @__PURE__ */ jsxDEV17(Card, {
          title: model.name,
          href: model.url,
          className: "model-card",
          children: /* @__PURE__ */ jsxDEV17("span", {
            className: "card-link-text",
            children: "View on Cliprise →"
          }, undefined, false, undefined, this)
        }, model.url, false, undefined, this))
      }, undefined, false, undefined, this),
      models.length === 0 && /* @__PURE__ */ jsxDEV17("div", {
        className: "empty-state",
        children: /* @__PURE__ */ jsxDEV17("p", {
          children: "No models match your search."
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}

// src/pages/ResourcesPage.tsx
import { useState as useState9, useCallback as useCallback9, useMemo as useMemo3 } from "react";
import { jsxDEV as jsxDEV18 } from "react/jsx-dev-runtime";
function ResourcesPage() {
  const [openSections, setOpenSections] = useState9(new Set(["coreFeatures", "startingGuides", "bestPractices", "modelGuides", "comparisons", "workflowGuides"]));
  const { query } = useSearch();
  const debouncedQuery = useDebounce(query, 200);
  const sections = useMemo3(() => [
    { id: "coreFeatures", title: "Core Feature Pages", items: recommendedResources.coreFeatures },
    { id: "startingGuides", title: "Best Starting Guides", items: recommendedResources.startingGuides },
    { id: "bestPractices", title: "Best Practice Guides", items: recommendedResources.bestPractices },
    { id: "modelGuides", title: "Model Guides for AI Image Creation", items: recommendedResources.modelGuides },
    { id: "comparisons", title: "Comparisons for Model Selection", items: recommendedResources.comparisons },
    { id: "workflowGuides", title: "Workflow Guides", items: recommendedResources.workflowGuides }
  ], []);
  const filteredSections = useMemo3(() => {
    if (!debouncedQuery.trim())
      return sections;
    const lowerQuery = debouncedQuery.toLowerCase();
    return sections.map((section) => ({
      ...section,
      items: section.items.filter((item) => item.title.toLowerCase().includes(lowerQuery))
    })).filter((section) => section.items.length > 0);
  }, [sections, debouncedQuery]);
  const toggleSection = useCallback9((id) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);
  return /* @__PURE__ */ jsxDEV18("div", {
    className: "page resources-page",
    children: [
      /* @__PURE__ */ jsxDEV18("h1", {
        className: "page-title",
        children: "Recommended Resources"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV18("p", {
        className: "page-subtitle",
        children: "Curated Cliprise resources organized by category. Click sections to expand or collapse."
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV18("div", {
        className: "resource-sections",
        children: filteredSections.map((section) => /* @__PURE__ */ jsxDEV18("div", {
          className: "resource-section",
          children: [
            /* @__PURE__ */ jsxDEV18("button", {
              className: "resource-section-header",
              onClick: () => toggleSection(section.id),
              "aria-expanded": openSections.has(section.id),
              children: [
                /* @__PURE__ */ jsxDEV18("span", {
                  className: "resource-section-title",
                  children: [
                    section.title,
                    " (",
                    section.items.length,
                    ")"
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV18("span", {
                  className: `chevron ${openSections.has(section.id) ? "open" : ""}`,
                  children: "▼"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            openSections.has(section.id) && /* @__PURE__ */ jsxDEV18("div", {
              className: "resource-section-body",
              children: /* @__PURE__ */ jsxDEV18(LinkGrid, {
                items: section.items,
                columns: 2
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this)
          ]
        }, section.id, true, undefined, this))
      }, undefined, false, undefined, this),
      filteredSections.length === 0 && /* @__PURE__ */ jsxDEV18("div", {
        className: "empty-state",
        children: /* @__PURE__ */ jsxDEV18("p", {
          children: "No resources match your search."
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}

// src/pages/GuidesPage.tsx
import { useState as useState10, useMemo as useMemo4, useReducer as useReducer2 } from "react";
import { jsxDEV as jsxDEV19 } from "react/jsx-dev-runtime";
var initialFormulaState = {
  subject: "",
  environment: "",
  composition: "",
  lighting: "",
  style: "",
  camera: "",
  mood: "",
  quality: "",
  restrictions: ""
};
function formulaReducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return { ...state, [action.field]: action.value };
    case "RESET":
      return initialFormulaState;
    default:
      return state;
  }
}
var formulaFields = [
  { key: "subject", label: "Subject", placeholder: "e.g., A realistic portrait of a creative professional" },
  { key: "environment", label: "Environment", placeholder: "e.g., in a modern office" },
  { key: "composition", label: "Composition", placeholder: "e.g., medium close-up composition" },
  { key: "lighting", label: "Lighting", placeholder: "e.g., soft window light" },
  { key: "style", label: "Style", placeholder: "e.g., editorial business photography style" },
  { key: "camera", label: "Camera/Lens Feel", placeholder: "e.g., shallow depth of field" },
  { key: "mood", label: "Mood", placeholder: "e.g., calm confident mood" },
  { key: "quality", label: "Quality Details", placeholder: "e.g., high detail, natural skin tones" },
  { key: "restrictions", label: "Restrictions", placeholder: "e.g., no text, no extra fingers, no distorted face" }
];
function GuidesPage() {
  const [formulaState, dispatch] = useReducer2(formulaReducer, initialFormulaState);
  const [showExplanation, setShowExplanation] = useState10(true);
  const generatedPrompt = useMemo4(() => {
    const parts = [
      formulaState.subject,
      formulaState.environment ? `in ${formulaState.environment}` : "",
      formulaState.composition,
      formulaState.lighting,
      formulaState.style,
      formulaState.camera,
      formulaState.mood,
      formulaState.quality,
      formulaState.restrictions
    ].filter(Boolean);
    return parts.join(", ") + (parts.length > 0 ? "." : "");
  }, [formulaState]);
  return /* @__PURE__ */ jsxDEV19("div", {
    className: "page guides-page",
    children: [
      /* @__PURE__ */ jsxDEV19("h1", {
        className: "page-title",
        children: "Prompt Engineering Guides"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV19("p", {
        className: "page-subtitle",
        children: "Learn why prompts work, how to structure them, and build your own."
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV19("section", {
        className: "section",
        children: [
          /* @__PURE__ */ jsxDEV19("button", {
            className: "collapsible-header",
            onClick: () => setShowExplanation(!showExplanation),
            "aria-expanded": showExplanation,
            children: [
              /* @__PURE__ */ jsxDEV19("h2", {
                children: "Why AI Image Generation Is More Than a Prompt"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV19("span", {
                className: `chevron ${showExplanation ? "open" : ""}`,
                children: "▼"
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this),
          showExplanation && /* @__PURE__ */ jsxDEV19("div", {
            className: "content-block guide-content",
            children: whyMoreThanPrompt.split(`

`).map((block, i) => {
              if (block.startsWith("```")) {
                const code = block.replace(/```\n?/g, "").trim();
                return /* @__PURE__ */ jsxDEV19(CodeBlock, {
                  code
                }, i, false, undefined, this);
              }
              if (block.startsWith("- ")) {
                return /* @__PURE__ */ jsxDEV19("ul", {
                  children: block.split(`
`).map((line, j) => /* @__PURE__ */ jsxDEV19("li", {
                    children: line.replace(/^- /, "")
                  }, j, false, undefined, this))
                }, i, false, undefined, this);
              }
              return /* @__PURE__ */ jsxDEV19("p", {
                children: block
              }, i, false, undefined, this);
            })
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV19("section", {
        className: "section",
        children: [
          /* @__PURE__ */ jsxDEV19("h2", {
            children: "The AI Image Prompt Formula"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV19(CodeBlock, {
            code: promptFormula
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV19("h3", {
            children: "Example"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV19(CodeBlock, {
            code: promptFormulaExample
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV19("section", {
        className: "section",
        children: [
          /* @__PURE__ */ jsxDEV19("h2", {
            children: "The Visual Brief Formula"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV19(CodeBlock, {
            code: visualBriefFormula
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV19("section", {
        className: "section formula-builder",
        children: [
          /* @__PURE__ */ jsxDEV19("h2", {
            children: "Interactive Prompt Builder"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV19("p", {
            children: "Fill in each slot below to build your own prompt using the formula."
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV19("div", {
            className: "formula-fields",
            children: formulaFields.map((field) => /* @__PURE__ */ jsxDEV19("div", {
              className: "formula-field",
              children: [
                /* @__PURE__ */ jsxDEV19("label", {
                  htmlFor: `formula-${field.key}`,
                  children: field.label
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV19("input", {
                  id: `formula-${field.key}`,
                  type: "text",
                  value: formulaState[field.key],
                  onChange: (e) => dispatch({ type: "UPDATE_FIELD", field: field.key, value: e.target.value }),
                  placeholder: field.placeholder,
                  className: "formula-input"
                }, undefined, false, undefined, this)
              ]
            }, field.key, true, undefined, this))
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV19("div", {
            className: "formula-actions",
            children: /* @__PURE__ */ jsxDEV19("button", {
              className: "btn btn-secondary",
              onClick: () => dispatch({ type: "RESET" }),
              children: "Reset"
            }, undefined, false, undefined, this)
          }, undefined, false, undefined, this),
          generatedPrompt.length > 1 && /* @__PURE__ */ jsxDEV19("div", {
            className: "formula-result",
            children: [
              /* @__PURE__ */ jsxDEV19("h3", {
                children: "Your Generated Prompt"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV19(CodeBlock, {
                code: generatedPrompt
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this)
        ]
      }, undefined, true, undefined, this)
    ]
  }, undefined, true, undefined, this);
}

// src/pages/UseCasesPage.tsx
import { useMemo as useMemo5 } from "react";
import { jsxDEV as jsxDEV20 } from "react/jsx-dev-runtime";
var useCaseIcons = {
  "AI product images": "&#128722;",
  "AI e-commerce photos": "&#128717;",
  "AI art generation": "&#127912;",
  "AI profile pictures": "&#128100;",
  "AI avatars": "&#129489;",
  "AI YouTube thumbnails": "&#127909;",
  "AI podcast cover art": "&#127911;",
  "AI album art": "&#127926;",
  "AI social media images": "&#128247;",
  "AI ad creatives": "&#128226;",
  "AI logo concepts": "&#127752;",
  "AI fashion photography": "&#128087;",
  "AI real estate visuals": "&#127968;",
  "AI interior design concepts": "&#128715;",
  "AI architecture visualization": "&#127959;",
  "AI background replacement": "&#127749;",
  "AI image editing": "&#9999;",
  "AI photo enhancement": "&#10024;",
  "AI image upscaling": "&#128200;",
  "AI print-on-demand designs": "&#128084;",
  "AI images for video references": "&#127902;",
  "AI image-to-video source frames": "&#127916;"
};
function UseCasesPage() {
  const { query } = useSearch();
  const debouncedQuery = useDebounce(query, 200);
  const filteredUseCases = useMemo5(() => {
    if (!debouncedQuery.trim())
      return useCases;
    const lower = debouncedQuery.toLowerCase();
    return useCases.filter((uc) => uc.toLowerCase().includes(lower));
  }, [debouncedQuery]);
  return /* @__PURE__ */ jsxDEV20("div", {
    className: "page use-cases-page",
    children: [
      /* @__PURE__ */ jsxDEV20("h1", {
        className: "page-title",
        children: "Best Use Cases for AI Image Generation"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV20("p", {
        className: "page-subtitle",
        children: useCaseIntro
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV20("div", {
        className: "use-cases-grid",
        children: filteredUseCases.map((useCase) => /* @__PURE__ */ jsxDEV20("div", {
          className: "use-case-card",
          children: [
            /* @__PURE__ */ jsxDEV20("span", {
              className: "use-case-icon",
              dangerouslySetInnerHTML: { __html: useCaseIcons[useCase] || "&#128640;" }
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV20("span", {
              className: "use-case-label",
              children: useCase
            }, undefined, false, undefined, this)
          ]
        }, useCase, true, undefined, this))
      }, undefined, false, undefined, this),
      filteredUseCases.length === 0 && /* @__PURE__ */ jsxDEV20("div", {
        className: "empty-state",
        children: /* @__PURE__ */ jsxDEV20("p", {
          children: "No use cases match your search."
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}

// src/pages/MarkdownViewerPage.tsx
import { useEffect as useEffect7, useState as useState11 } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";
import { jsxDEV as jsxDEV21 } from "react/jsx-dev-runtime";
function MarkdownViewerPage() {
  const { params, navigate } = useRouter();
  const [html, setHtml] = useState11("");
  const [loading, setLoading] = useState11(true);
  const [error, setError] = useState11(null);
  const resource = relatedGitHubResources.find((r) => r.id === params.id);
  useEffect7(() => {
    const res = relatedGitHubResources.find((r) => r.id === params.id);
    if (!res) {
      setError("Resource not found.");
      setLoading(false);
      return;
    }
    let cancelled = false;
    async function fetchMarkdown() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(res.rawUrl);
        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
        }
        const text = await response.text();
        const baseUrl = res.rawUrl.replace(/\/[^/]+$/, "/");
        const renderer = new marked.Renderer;
        renderer.image = ({ href, title, text: text2 }) => {
          const resolvedHref = href && !href.match(/^(https?:)?\/\//) && !href.startsWith("#") ? baseUrl + href.replace(/^\.\//, "") : href;
          const titleAttr = title ? ` title="${title}"` : "";
          return `<img src="${resolvedHref}" alt="${text2 || ""}"${titleAttr} />`;
        };
        renderer.link = ({ href, title, tokens }) => {
          const linkText = tokens?.map((t) => t.raw || t.text || "").join("") || "";
          const resolvedHref = href && !href.match(/^(https?:)?\/\//) && !href.startsWith("#") ? baseUrl + href.replace(/^\.\//, "") : href;
          const titleAttr = title ? ` title="${title}"` : "";
          return `<a href="${resolvedHref}"${titleAttr} target="_blank" rel="noopener noreferrer">${linkText}</a>`;
        };
        const rendered = await marked(text, { renderer });
        const sanitized = DOMPurify.sanitize(rendered, {
          ADD_TAGS: ["details", "summary"],
          ALLOWED_ATTR: ["style", "align", "open", "href", "src", "alt", "title", "target", "rel", "class", "id"]
        });
        if (!cancelled) {
          setHtml(sanitized);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Failed to load markdown content.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }
    fetchMarkdown();
    return () => {
      cancelled = true;
    };
  }, [params.id]);
  return /* @__PURE__ */ jsxDEV21("div", {
    className: "page markdown-viewer",
    children: [
      /* @__PURE__ */ jsxDEV21("button", {
        className: "btn btn-secondary markdown-back-btn",
        onClick: () => navigate("/"),
        children: "← Back"
      }, undefined, false, undefined, this),
      resource && /* @__PURE__ */ jsxDEV21("h1", {
        className: "markdown-viewer-title",
        children: resource.title
      }, undefined, false, undefined, this),
      loading && /* @__PURE__ */ jsxDEV21("div", {
        className: "markdown-loading",
        children: [
          /* @__PURE__ */ jsxDEV21("div", {
            className: "spinner"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV21("p", {
            children: "Loading content..."
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      error && /* @__PURE__ */ jsxDEV21("div", {
        className: "markdown-error",
        children: [
          /* @__PURE__ */ jsxDEV21("p", {
            children: error
          }, undefined, false, undefined, this),
          resource && /* @__PURE__ */ jsxDEV21("a", {
            href: resource.url,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "btn btn-primary",
            children: "View on GitHub"
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      !loading && !error && /* @__PURE__ */ jsxDEV21("div", {
        className: "markdown-content",
        dangerouslySetInnerHTML: { __html: html }
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}

// src/App.tsx
import { jsxDEV as jsxDEV22 } from "react/jsx-dev-runtime";
function RouteRenderer() {
  const { currentPath } = useRouter();
  const page = useMemo6(() => {
    if (currentPath === "/")
      return /* @__PURE__ */ jsxDEV22(HomePage, {}, undefined, false, undefined, this);
    if (currentPath === "/prompts")
      return /* @__PURE__ */ jsxDEV22(PromptsPage, {}, undefined, false, undefined, this);
    if (currentPath.startsWith("/prompts/"))
      return /* @__PURE__ */ jsxDEV22(PromptDetailPage, {}, undefined, false, undefined, this);
    if (currentPath.startsWith("/markdown/"))
      return /* @__PURE__ */ jsxDEV22(MarkdownViewerPage, {}, undefined, false, undefined, this);
    if (currentPath === "/models")
      return /* @__PURE__ */ jsxDEV22(ModelsPage, {}, undefined, false, undefined, this);
    if (currentPath === "/resources")
      return /* @__PURE__ */ jsxDEV22(ResourcesPage, {}, undefined, false, undefined, this);
    if (currentPath === "/guides")
      return /* @__PURE__ */ jsxDEV22(GuidesPage, {}, undefined, false, undefined, this);
    if (currentPath === "/use-cases")
      return /* @__PURE__ */ jsxDEV22(UseCasesPage, {}, undefined, false, undefined, this);
    return /* @__PURE__ */ jsxDEV22(HomePage, {}, undefined, false, undefined, this);
  }, [currentPath]);
  return page;
}
function App() {
  return /* @__PURE__ */ jsxDEV22(ThemeProvider, {
    children: /* @__PURE__ */ jsxDEV22(SearchProvider, {
      children: /* @__PURE__ */ jsxDEV22(RouterProvider, {
        children: /* @__PURE__ */ jsxDEV22(Layout, {
          children: /* @__PURE__ */ jsxDEV22(RouteRenderer, {}, undefined, false, undefined, this)
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this)
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}

// src/main.tsx
import { jsxDEV as jsxDEV23 } from "react/jsx-dev-runtime";
var container = document.getElementById("root");
if (!container) {
  throw new Error("Root element not found. Add a <div id='root'></div> to your HTML.");
}
var root = createRoot(container);
root.render(/* @__PURE__ */ jsxDEV23(App, {}, undefined, false, undefined, this));
