import React, { useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { LoginPage } from "./components/LoginPage";
import { HomePage } from "./components/HomePage";
import { DashboardPage } from "./components/DashboardPage";

export type User = {
  name: string;
  email: string;
};

export type Dashboard = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<
    "landing" | "login" | "home" | "dashboard"
  >("landing");
  const [user, setUser] = useState<User | null>(null);
  const [selectedDashboard, setSelectedDashboard] = useState<
    string | null
  >(null);

  const handleLogin = (email: string, password: string) => {
    if (email.endsWith("@pln.co.id")) {
      const userName = email
        .split("@")[0]
        .replace(".", " ")
        .replace(/\b\w/g, (l) => l.toUpperCase());
      setUser({ name: userName, email });
      setCurrentPage("home");
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage("landing");
    setSelectedDashboard(null);
  };

  const navigateTo = (
    page: "landing" | "login" | "home" | "dashboard",
    dashboardId?: string,
  ) => {
    setCurrentPage(page);
    if (dashboardId) {
      setSelectedDashboard(dashboardId);
    }
  };

  if (currentPage === "landing") {
    return (
      <LandingPage
        onNavigateToLogin={() => navigateTo("login")}
      />
    );
  }

  if (currentPage === "login") {
    return (
      <LoginPage
        onLogin={handleLogin}
        onBack={() => navigateTo("landing")}
      />
    );
  }

  if (currentPage === "home" && user) {
    return (
      <HomePage
        user={user}
        onLogout={handleLogout}
        onSelectDashboard={(dashboardId) =>
          navigateTo("dashboard", dashboardId)
        }
      />
    );
  }

  if (
    currentPage === "dashboard" &&
    user &&
    selectedDashboard
  ) {
    return (
      <DashboardPage
        user={user}
        dashboardId={selectedDashboard}
        onLogout={handleLogout}
        onBack={() => navigateTo("home")}
      />
    );
  }

  return (
    <LandingPage
      onNavigateToLogin={() => navigateTo("login")}
    />
  );
}