/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Sprout, User, LogOut, Sparkles, BookOpen, Calendar, HelpCircle, Calculator } from "lucide-react";
import { UserProfile } from "../types";

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: UserProfile | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export default function Navigation({
  activeTab,
  setActiveTab,
  user,
  onOpenAuth,
  onLogout
}: NavigationProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-900/10 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand / Logo */}
        <div 
          onClick={() => setActiveTab("home")} 
          className="flex cursor-pointer items-center space-x-2.5 transition active:scale-95"
          id="nav-logo"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-amber-500 text-white shadow-md shadow-emerald-700/10">
            <Sprout className="h-5.5 w-5.5" />
          </div>
          <div>
            <h1 className="font-serif text-lg font-bold tracking-tight text-emerald-950 sm:text-xl">
              Mango<span className="font-sans text-amber-600 font-semibold text-sm ml-1 px-1.5 py-0.5 rounded-full bg-amber-50">Pulse</span>
            </h1>
            <p className="text-[10px] font-medium tracking-widest text-emerald-800/80 uppercase">AI Agronomy System</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1" id="nav-desktop-tabs">
          {[
            { id: "home", label: "Home", icon: Sprout },
            { id: "detector", label: "AI Diagnostic Lab", icon: Sparkles },
            { id: "library", label: "Disease Encyclopedia", icon: BookOpen },
            { id: "planner", label: "Seasonal Care Planner", icon: Calendar },
            { id: "calculator", label: "Dosage Calibrator", icon: Calculator },
          ].map((tab) => {
            const IconComponent = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-btn-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
                  isSelected
                    ? "bg-emerald-900/10 text-emerald-900"
                    : "text-emerald-700/80 hover:bg-emerald-50 hover:text-emerald-950"
                }`}
              >
                <IconComponent className={`h-4.5 w-4.5 ${isSelected ? "text-emerald-800" : "text-emerald-600/70"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Account Corner */}
        <div className="flex items-center space-x-3" id="nav-user-actions">
          {user ? (
            <div className="flex items-center space-x-2.5 rounded-full border border-emerald-600/10 bg-emerald-500/5 py-1 pl-1.5 pr-3">
              <div className="flex h-7.5 w-7.5 items-center justify-center rounded-full bg-emerald-800 font-sans text-xs font-bold text-white uppercase select-none">
                {user.name.charAt(0)}
              </div>
              <div className="hidden text-left sm:block">
                <p className="text-xs font-semibold leading-tight text-emerald-950">{user.name}</p>
                <p className="text-[9px] text-emerald-800 font-medium">{user.role}</p>
              </div>
              <button 
                onClick={onLogout}
                id="btn-logout"
                title="Sign out of account"
                className="ml-1.5 rounded p-1 text-emerald-800 hover:bg-emerald-100 hover:text-emerald-950 active:scale-95 transition"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              id="btn-open-sign-in"
              className="flex items-center space-x-2 rounded-xl bg-gradient-to-r from-emerald-800 to-emerald-900 hover:from-emerald-900 hover:to-emerald-950 text-white font-medium text-xs sm:text-sm px-4 py-2.5 shadow-sm hover:shadow active:scale-[0.98] transition"
            >
              <User className="h-4 w-4" />
              <span>Grower Sign In</span>
            </button>
          )}
        </div>

      </div>

      {/* Mobile Sticky Tab bar (Elegant footer tabs for mobile devices) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex h-16 border-t border-emerald-900/10 bg-white/95 backdrop-blur-md md:hidden justify-around items-center px-1 shadow-[0_-4px_24px_rgba(34,79,52,0.06)]">
        {[
          { id: "home", label: "Home", icon: Sprout },
          { id: "detector", label: "AI Lab", icon: Sparkles },
          { id: "library", label: "Library", icon: BookOpen },
          { id: "planner", label: "Care Planner", icon: Calendar },
          { id: "calculator", label: "Dosage", icon: Calculator },
        ].map((tab) => {
          const IconComponent = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-btn-mobile-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className="flex flex-col items-center justify-center w-16 h-full text-center transition"
            >
              <IconComponent className={`h-5 w-5 mb-1 ${isSelected ? "text-emerald-900 scale-110 font-bold" : "text-emerald-600/60"}`} />
              <span className={`text-[10px] font-medium leading-none ${isSelected ? "text-emerald-950 font-semibold" : "text-emerald-700/70"}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
