import { EmailStats as EmailStatsComponent } from "./EmailStats";
import { Toaster } from "./ui/sonner";
import { APP_CONSTANTS } from "../utils/appConstants";

export function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">ATROYOUNCE Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Email collection and client acquisition analytics
          </p>
        </div>
        <EmailStatsComponent />
      </div>
      
      {/* Toast Notifications */}
      <Toaster 
        position={APP_CONSTANTS.TOAST_POSITION}
        toastOptions={{
          style: APP_CONSTANTS.TOAST_STYLES,
        }}
      />
    </div>
  );
}