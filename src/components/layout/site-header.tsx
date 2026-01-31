"use client";

import Header from "./header";
import MobileHeader from "./MobileHeader";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-black shadow-sm h-16 flex justify-center border-b">
      <div className="container flex items-center justify-between">
        <div className="flex-1">
          {/* Logo or Left Content can go here */}
        </div>

        <div className="flex items-center justify-end space-x-4">
          <Header />
          <div className="lg:hidden">
            <MobileHeader />
          </div>
        </div>
      </div>
    </header>
  );
}
