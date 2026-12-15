import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Public & Landing
import { LandingPage } from '../pages/landing/LandingPage';
import { HowItWorksPage } from '../pages/landing/HowItWorksPage';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';

// Candidate
import { CandidateDashboard } from '../pages/candidate/CandidateDashboard';
import { CandidateProfile } from '../pages/candidate/CandidateProfile';
import { MyProjects } from '../pages/candidate/MyProjects';
import { ProjectSubmission } from '../pages/candidate/ProjectSubmission';
import { ProjectDetails } from '../pages/candidate/ProjectDetails';
import { CandidateAssessments } from '../pages/candidate/CandidateAssessments';
import { CandidateReports } from '../pages/candidate/CandidateReports';
import { CandidateSettings } from '../pages/candidate/CandidateSettings';

// Reviewer
import { ReviewerDashboard } from '../pages/reviewer/ReviewerDashboard';
import { ReviewerAssignments } from '../pages/reviewer/ReviewerAssignments';
import { ReviewWorkspace } from '../pages/reviewer/ReviewWorkspace';
import { ReviewerQuestions } from '../pages/reviewer/ReviewerQuestions';
import { ReviewerReports } from '../pages/reviewer/ReviewerReports';

// Recruiter
import { RecruiterDashboard } from '../pages/recruiter/RecruiterDashboard';
import { CandidateDirectory } from '../pages/recruiter/CandidateDirectory';
import { CandidatePublicProfile } from '../pages/recruiter/CandidatePublicProfile';
import { CandidateCompare } from '../pages/recruiter/CandidateCompare';
import { SavedCandidates } from '../pages/recruiter/SavedCandidates';
import { RecruiterReports } from '../pages/recruiter/RecruiterReports';

// Reports & Shared
import { EvaluationReportView } from '../pages/reports/EvaluationReportView';
import { NotificationsPage } from '../pages/notifications/NotificationsPage';
import { SettingsPage } from '../pages/settings/SettingsPage';

// Admin
import { AdminDashboard } from '../pages/admin/AdminDashboard';
import { AdminUsers } from '../pages/admin/AdminUsers';
import { AdminProjects } from '../pages/admin/AdminProjects';
import { AdminReviews } from '../pages/admin/AdminReviews';
import { AdminActivity } from '../pages/admin/AdminActivity';

// Error
import { NotFoundPage } from '../pages/errors/NotFoundPage';

export function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/candidates" element={<CandidateDirectory />} />
      <Route path="/candidates/:id" element={<CandidatePublicProfile />} />
      <Route path="/reports/:id" element={<EvaluationReportView />} />

      {/* Candidate Routes */}
      <Route path="/candidate" element={<CandidateDashboard />} />
      <Route path="/candidate/profile" element={<CandidateProfile />} />
      <Route path="/candidate/projects" element={<MyProjects />} />
      <Route path="/candidate/projects/new" element={<ProjectSubmission />} />
      <Route path="/candidate/projects/:id" element={<ProjectDetails />} />
      <Route path="/candidate/assessments" element={<CandidateAssessments />} />
      <Route path="/candidate/assessments/:id" element={<CandidateAssessments />} />
      <Route path="/candidate/reports" element={<CandidateReports />} />
      <Route path="/candidate/settings" element={<CandidateSettings />} />

      {/* Reviewer Routes */}
      <Route path="/reviewer" element={<ReviewerDashboard />} />
      <Route path="/reviewer/assignments" element={<ReviewerAssignments />} />
      <Route path="/reviewer/projects/:id" element={<ReviewWorkspace />} />
      <Route path="/reviewer/reviews/:id" element={<ReviewWorkspace />} />
      <Route path="/reviewer/questions" element={<ReviewerQuestions />} />
      <Route path="/reviewer/reports" element={<ReviewerReports />} />

      {/* Recruiter Routes */}
      <Route path="/recruiter" element={<RecruiterDashboard />} />
      <Route path="/recruiter/candidates" element={<CandidateDirectory />} />
      <Route path="/recruiter/compare" element={<CandidateCompare />} />
      <Route path="/recruiter/saved" element={<SavedCandidates />} />
      <Route path="/recruiter/reports" element={<RecruiterReports />} />

      {/* Shared Routes */}
      <Route path="/notifications" element={<NotificationsPage />} />
      <Route path="/settings" element={<SettingsPage />} />

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/users" element={<AdminUsers />} />
      <Route path="/admin/projects" element={<AdminProjects />} />
      <Route path="/admin/reviews" element={<AdminReviews />} />
      <Route path="/admin/activity" element={<AdminActivity />} />

      {/* 404 Fallback */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
