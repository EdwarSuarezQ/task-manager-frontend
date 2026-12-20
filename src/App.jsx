import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import HomePage from "./pages/HomePage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import TasksPage from "./pages/TasksPage";
import TaskFormPage from "./pages/TaskFormPage";
import ProfilePage from "./pages/ProfilePage";
import TaskDetailPage from "./pages/TaskDetailPage";
import UserSettingsPage from "./pages/UserSettingsPage";
import AdminUsersPage from "./pages/AdminUsersPage";

import ProtecteRoute from "./ProtectedRoute";
import { TaskProvider } from "./context/TasksContext";
import Navbar from "./components/Navbar";
import AvisoServidor from "./components/AvisoServidor";
import { NotificationsProvider } from "./context/NotificationsContext";

function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <NotificationsProvider>
          <BrowserRouter>
            <Navbar />
            <AvisoServidor />
            <main className="container mx-auto px-4 sm:px-10 pt-16">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                <Route element={<ProtecteRoute />}>
                  <Route path="/tasks" element={<TasksPage />} />
                  <Route path="/add-task" element={<TaskFormPage />} />
                  <Route path="/tasks/:id" element={<TaskFormPage />} />
                  <Route path="/tasks/view/:id" element={<TaskDetailPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/settings" element={<UserSettingsPage />} />
                  <Route path="/admin" element={<AdminUsersPage />} />
                </Route>
              </Routes>
            </main>
          </BrowserRouter>
        </NotificationsProvider>
      </TaskProvider>
    </AuthProvider>
  );
}

export default App;
