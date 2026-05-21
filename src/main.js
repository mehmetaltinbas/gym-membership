import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './features/auth/context/AuthContext.js'
import { GymDataProvider } from './shared/context/GymDataContext.js'
import { ProtectedRoute } from './features/auth/components/ProtectedRoute.js'
import { DashboardLayout } from './shared/layouts/DashboardLayout.js'
import { LandingPage } from './features/landing/components/LandingPage.js'
import { LoginPage } from './features/auth/components/LoginPage.js'
import { RegisterPage } from './features/auth/components/RegisterPage.js'
import { DashboardPage } from './features/dashboard/components/DashboardPage.js'
import { MembersPage } from './features/members/components/MembersPage.js'
import { MemberFormPage } from './features/members/components/MemberFormPage.js'
import { ClassesPage } from './features/classes/components/ClassesPage.js'
import { BookClassPage } from './features/classes/components/BookClassPage.js'
import './index.css'

/* Application entry point: wires the context providers and the route table. */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <GymDataProvider>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected management routes */}
            <Route element={<ProtectedRoute />}>
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/members" element={<MembersPage />} />
                <Route path="/members/new" element={<MemberFormPage />} />
                <Route path="/members/:id/edit" element={<MemberFormPage />} />
                <Route path="/classes" element={<ClassesPage />} />
                <Route path="/classes/book" element={<BookClassPage />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </GymDataProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
