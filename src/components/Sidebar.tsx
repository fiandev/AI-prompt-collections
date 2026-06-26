import React, { useState } from "react";
import { useRouter } from "../context/RouterContext";

interface NavItem {
  path: string;
  label: string;
  icon: string;
}

const navItems: NavItem[] = [
  { path: "/", label: "Home", icon: "&#127968;" },
  { path: "/prompts", label: "Prompts", icon: "&#9997;" },
  { path: "/models", label: "Models", icon: "&#129302;" },
  { path: "/resources", label: "Resources", icon: "&#128218;" },
  { path: "/guides", label: "Guides", icon: "&#128161;" },
  { path: "/use-cases", label: "Use Cases", icon: "&#127912;" },
];

export function Sidebar() {
  const { currentPath, navigate } = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? "sidebar-collapsed" : ""}`}>
      <button
        className="sidebar-toggle"
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? "\u276F" : "\u276E"}
      </button>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.path}
            className={`sidebar-link ${currentPath === item.path || (item.path !== "/" && currentPath.startsWith(item.path)) ? "active" : ""}`}
            onClick={() => navigate(item.path)}
            title={item.label}
          >
            <span className="sidebar-icon" dangerouslySetInnerHTML={{ __html: item.icon }} />
            {!collapsed && <span className="sidebar-label">{item.label}</span>}
          </button>
        ))}
      </nav>
    </aside>
  );
}
