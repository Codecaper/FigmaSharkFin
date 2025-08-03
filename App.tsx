import { useState, useEffect } from "react";
import { useEmailCollection } from "./hooks/useEmailCollection";
import { AdminDashboard } from "./components/AdminDashboard";
import { MainLayout } from "./components/MainLayout";

function AppContent() {
  const [showAdmin, setShowAdmin] = useState(false);
  const { emailStats, todayCount, handleEmailSubmit } = useEmailCollection();

  // Check for admin mode in URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setShowAdmin(params.get('admin') === 'true');
  }, []);

  // Show admin panel if ?admin=true in URL
  if (showAdmin) {
    return <AdminDashboard />;
  }

  return (
    <MainLayout 
      onEmailSubmit={handleEmailSubmit}
      totalEmailCount={emailStats.total}
    />
  );
}

export default function App() {
  return <AppContent />;
}