import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import React from "react";
import GlobalStyles from "../src/styles/GlobalStyles";
import Account from "./pages/Account";
import { HomePage } from "./pages/HomePage";
import ToDo from "./pages/Todo";
import PageNotFound from "./pages/PageNotFound";
import Settings from "./pages/Settings";
import Users from "./pages/Users";
import Login from "../src/pages/Login";
import AppLayout from "./ui/AppLayout";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

//prime react
import { PrimeReactProvider, PrimeReactContext } from "primereact/api";
import "primeicons/primeicons.css"; // PrimeIcons
import "primereact/resources/primereact.min.css"; // Core CSS
import "primereact/resources/themes/lara-light-cyan/theme.css";
//import "primereact/resources/themes/arya-green/theme.css";
import { Toaster } from "react-hot-toast";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ProtectedRoute from "./ui/ProtectedRoute";

//import "../src/utils/style.css";
import "/node_modules/primeflex/primeflex.css";
import Schedule from "./pages/Schedule";
import Tasks from "./pages/Tasks";
import Dashboard from "./pages/Dashboard";
import Recover from "./pages/Recover";
import Update from "./pages/Update";
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1, //ez elvileg azért 1 mert ha nulla akkor valmiért éhány query kétszer fut le
    },
  },
});
const admin = true;
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      <PrimeReactProvider>
        <GlobalStyles />
        <BrowserRouter>
          <Routes>
            <Route
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate replace to="homepage" />} />
              <Route path="account" element={<Account />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="homepage" element={<HomePage />} />
              <Route path="settings" element={<Settings />} />
              <Route path="users" element={<Users />} />
              <Route path="schedule" element={<Schedule />} />
              <Route path="tasks" element={<Tasks />} />
              <Route path="todo" element={<ToDo />} />
            </Route>
            <Route path="login" element={<Login />} />
            <Route path="recover" element={<Recover />} />
            <Route path="update" element={<Update />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </BrowserRouter>
        <Toaster
          position="top-center"
          gutter={15}
          containerStyle={{ margin: "10px" }}
          toastOptions={{
            success: { duration: 3000 },
            error: { duration: 5000 },
            style: {
              fontSize: "16px",
              maxWidth: "500px",
              padding: "16px 24px",
              backgroundColor: "var:(--Primary-a30)",
              color: "var:(--Text-color)",
            },
          }}
        />
      </PrimeReactProvider>
    </QueryClientProvider>
  );
}

export default App;
