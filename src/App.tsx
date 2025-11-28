import { useState } from "react";
import { AuthProvider, useAuth } from "./context/authContext";
import LoginPage from "./pages/LoginPage";
import UsersPage from "./pages/UsersPage";
import VideosPage from "./pages/VideosPage";
import VideoUploadPage from "./pages/VideoUploadPage";
import DashboardLayout from "./components/DashboardLayout";
import ProfilePage from "./pages/ProfilePage";

function AppContent() {
  const { user, isLoading } = useAuth();
  const [currentPage, setCurrentPage] = useState<
    "users" | "videos" | "upload" | "profile"
  >("videos");

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return (
    <DashboardLayout currentPage={currentPage} onNavigate={setCurrentPage}>
      {currentPage === "users" && <UsersPage />}
      {currentPage === "videos" && <VideosPage />}
      {currentPage === "upload" && (
        <VideoUploadPage setCurrentPage={setCurrentPage} />
      )}
      {currentPage === "profile" && <ProfilePage />}
    </DashboardLayout>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
