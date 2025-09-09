"use client";

import React, { useState, useEffect } from "react";
import AppIcon from "../components/AppIcon";

const Home = () => {
  const [isDark, setIsDark] = useState(false); // Always start with false to prevent hydration mismatch
  const [activeTab, setActiveTab] = useState("newest");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    // Check localStorage for saved theme preference
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    // Use saved theme, or default to dark if no preference is saved
    const shouldBeDark = savedTheme ? savedTheme === "dark" : prefersDark;

    setIsDark(shouldBeDark);

    // Sync with the script in layout.tsx
    if (shouldBeDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);

    // Save theme preference to localStorage
    localStorage.setItem("theme", newTheme ? "dark" : "light");

    if (newTheme) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const newestApps = [
    {
      id: 1,
      name: "Companion",
      category: "Productivity",
      icon: "/apps/companion/icon.png",
      description: "AI-powered personal assistant",
      price: "Free",
      revenue: "$1.2k",
      screenshots: ["/apps/companion/ss1.png", "/apps/companion/ss2.png"],
    },
    {
      id: 2,
      name: "iOS Analytics",
      category: "Developer Tools",
      icon: "/apps/analitics/icon.png",
      description: "Analytics for iOS apps",
      price: "Free",
      screenshots: ["📱", "📱", "📱"],
    },
  ];

  const aiModels = [
    { name: "Text", icon: "📝", description: "Text generation" },
    { name: "Image", icon: "🖼️", description: "Image generation and clasification" },
    { name: "Audio", icon: "🎵", description: "Audio classification" },
    { name: "Video", icon: "🎬", description: "Video generation" },
  ];

  const trendingApps = [
    { name: "YouTube Insights", icon: "📈", category: "Analytics" },
    { name: "Comics Generator", icon: "🎨", category: "Entertainment" },
    { name: "iOS Analytics", icon: "📊", category: "Developer Tools" },
    { name: "Regenex", icon: "🔄", category: "Productivity" },
    { name: "Focus Loop", icon: "🎯", category: "Productivity" },
    { name: "AI Coach", icon: "🏃", category: "Health & Fitness" },
    { name: "LLM Cards", icon: "🃏", category: "Education" },
    { name: "Easy Assets", icon: "💎", category: "Finance" },
    { name: "Auto Sniper", icon: "🎯", category: "Gaming" },
    { name: "Persona", icon: "👤", category: "Social" },
    { name: "PDF Editor", icon: "📄", category: "Productivity" },
  ];

  const otherApps = [
    { name: "Beekeeper", icon: "🐝", category: "Tools" },
    { name: "Teacher's Voting", icon: "🗳️", category: "Education" },
    { name: "Algo Animation Engine", icon: "🎬", category: "Developer Tools" },
    { name: "You Are Alive", icon: "💭", category: "Social" },
    { name: "Communicator", icon: "💬", category: "Social" },
    { name: "Thrive Pages", icon: "📝", category: "Productivity" },
    { name: "QR Code Manager", icon: "📱", category: "Tools" },
    { name: "Windowed Todo App", icon: "📋", category: "Productivity" },
    { name: "Way to Home", icon: "🏠", category: "Games" },
  ];

  const categories = [
    { name: "Games", icon: "🎮", color: "bg-red-500" },
    { name: "Social", icon: "👥", color: "bg-blue-500" },
    { name: "Photo & Video", icon: "📷", color: "bg-green-500" },
    { name: "Music", icon: "🎵", color: "bg-purple-500" },
    { name: "Productivity", icon: "📊", color: "bg-orange-500" },
    { name: "Entertainment", icon: "🎬", color: "bg-pink-500" },
    { name: "Travel", icon: "✈️", color: "bg-cyan-500" },
    { name: "Health & Fitness", icon: "💪", color: "bg-emerald-500" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold">Newest</h1>
            {/* Theme Toggle */}
            <button
              onClick={e => {
                e.preventDefault();
                toggleTheme();
              }}
              className="w-10 h-6 bg-muted rounded-full relative transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background cursor-pointer"
              aria-label={`Switch to ${isClient && isDark ? "light" : "dark"} mode`}
              type="button"
            >
              <div
                className={`absolute top-0.5 w-5 h-5 bg-primary rounded-full transition-transform duration-200 ${
                  isClient && isDark ? "translate-x-4" : "translate-x-0.5"
                }`}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-primary-foreground text-xs">{isClient && isDark ? "🌙" : "☀️"}</span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto">
        {activeTab === "newest" && (
          <>
            {/* Newest Apps Section */}
            <section className="px-4 py-6">
              <h2 className="text-2xl font-bold mb-4">Apps</h2>
              <div className="space-y-4">
                {newestApps.map(app => (
                  <div key={app.id} className="bg-card rounded-2xl p-4 ios-card-shadow">
                    <div className="flex items-start space-x-4">
                      <AppIcon icon={app.icon} size="lg" />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold text-lg">{app.name}</h3>
                          <span className="text-xs bg-muted px-2 py-1 rounded-full">{app.category}</span>
                        </div>
                        <p className="text-muted-foreground text-sm mb-2">{app.description}</p>
                        <div className="flex items-center space-x-4 text-sm">
                          <span className="text-primary font-medium">{app.price}</span>
                          {app.revenue && <span className="text-zinc-600 font-medium">{app.revenue}</span>}
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex space-x-2">
                      {app.screenshots.map((screenshot, index) => (
                        <div
                          key={index}
                          className="w-20 h-36 bg-muted rounded-lg flex items-center justify-center overflow-hidden"
                        >
                          {screenshot.startsWith("/") ? (
                            <img
                              src={screenshot}
                              alt={`${app.name} screenshot ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-2xl">{screenshot}</span>
                          )}
                        </div>
                      ))}
                    </div>
                    <button className="w-full mt-4 ios-button">GET</button>
                  </div>
                ))}
              </div>
            </section>

            {/* AI Models Section */}
            <section className="px-4 py-6">
              <h2 className="text-2xl font-bold mb-4">AI Models</h2>
              <div className="grid grid-cols-2 gap-4">
                {aiModels.map((model, index) => (
                  <div key={index} className="bg-card rounded-2xl p-4 ios-card-shadow text-center">
                    <div className="mx-auto mb-3">
                      <AppIcon icon={model.icon} size="md" />
                    </div>
                    <h3 className="font-semibold text-lg mb-1">{model.name}</h3>
                    <p className="text-muted-foreground text-sm">{model.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === "apps" && (
          <>
            {/* Categories Section */}
            <section className="px-4 py-6">
              <h2 className="text-2xl font-bold mb-4">Categories</h2>
              <div className="grid grid-cols-4 gap-4">
                {categories.map((category, index) => (
                  <div key={index} className="text-center">
                    <div
                      className={`w-16 h-16 ${category.color} rounded-2xl flex items-center justify-center text-2xl mb-2 mx-auto`}
                    >
                      {category.icon}
                    </div>
                    <span className="text-xs text-muted-foreground">{category.name}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Trending Apps */}
            <section className="px-4 py-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Top Charts</h2>
                <span className="text-primary text-sm">See All</span>
              </div>
              <div className="space-y-3">
                {trendingApps.map((app, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <span className="text-2xl font-bold text-muted-foreground w-6">{index + 1}</span>
                    <AppIcon icon={app.icon} size="md" />
                    <div className="flex-1">
                      <h3 className="font-semibold">{app.name}</h3>
                      <p className="text-muted-foreground text-sm">{app.category}</p>
                    </div>
                    <button className="ios-button text-sm px-3 py-1">GET</button>
                  </div>
                ))}
              </div>
            </section>

            {/* Other Apps Section */}
            <section className="px-4 py-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-muted-foreground">More Apps</h2>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {otherApps.map((app, index) => (
                  <div key={index} className="text-center opacity-60 hover:opacity-80 transition-opacity">
                    <div className="mx-auto mb-2">
                      <AppIcon icon={app.icon} size="md" className="bg-muted" />
                    </div>
                    <h3 className="text-xs font-medium truncate">{app.name}</h3>
                    <p className="text-xs text-muted-foreground truncate">{app.category}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === "search" && (
          <section className="px-4 py-6">
            <div className="bg-card rounded-2xl p-6 ios-card-shadow text-center">
              <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">
                🔍
              </div>
              <h2 className="text-xl font-semibold mb-2">Search Apps</h2>
              <p className="text-muted-foreground mb-4">Find the perfect app for your needs</p>
              <div className="bg-muted rounded-lg p-3 text-muted-foreground">Search functionality coming soon...</div>
            </div>
          </section>
        )}

        {/* Bottom Spacing for Tab Bar */}
        <div className="h-20"></div>
      </main>

      {/* Bottom Tab Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
        <div className="max-w-md mx-auto px-4 py-2">
          <div className="flex items-center justify-around">
            <button onClick={() => setActiveTab("newest")} className="flex flex-col items-center space-y-1">
              <span className="text-2xl">📱</span>
              <span
                className={`text-xs font-medium ${activeTab === "newest" ? "text-primary" : "text-muted-foreground"}`}
              >
                Newest
              </span>
            </button>
            <button onClick={() => setActiveTab("apps")} className="flex flex-col items-center space-y-1">
              <span className="text-2xl">📱</span>
              <span
                className={`text-xs font-medium ${activeTab === "apps" ? "text-primary" : "text-muted-foreground"}`}
              >
                Apps
              </span>
            </button>
            <button onClick={() => setActiveTab("search")} className="flex flex-col items-center space-y-1">
              <span className="text-2xl">🔍</span>
              <span
                className={`text-xs font-medium ${activeTab === "search" ? "text-primary" : "text-muted-foreground"}`}
              >
                Search
              </span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Home;
