import React from "react";

export default function UserDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-white shadow p-4">
        <h1 className="text-blue-600 text-lg font-bold">پیش‌یار</h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 bg-gray-50">{children}</main>

      {/* Footer / Bottom Navigation */}
      <footer className="bg-white shadow p-4 fixed bottom-0 left-0 w-full">
        <nav className="flex justify-around">
          <button className="text-gray-600">خانه</button>
          <button className="text-gray-600">تراکنش‌ها</button>
          <button className="text-gray-600">کیف پول</button>
        </nav>
      </footer>
    </div>
  );
}
