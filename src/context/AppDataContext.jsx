import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialCandidates } from '../data/candidates';
import { initialProjects } from '../data/projects';
import { initialReviews } from '../data/reviews';
import { initialAssessments } from '../data/assessments';
import { initialReports } from '../data/reports';
import { initialActivity } from '../data/activity';
import { useNotifications } from './NotificationContext';
import { api } from '../services/api';

const AppDataContext = createContext();

const STORAGE_KEYS = {
  CANDIDATES: 'skillproof_data_candidates_v1',
  PROJECTS: 'skillproof_data_projects_v1',
  REVIEWS: 'skillproof_data_reviews_v1',
  ASSESSMENTS: 'skillproof_data_assessments_v1',
  REPORTS: 'skillproof_data_reports_v1',
  ACTIVITY: 'skillproof_data_activity_v1',
  SAVED_CANDIDATES: 'skillproof_saved_candidates_v1',
  COMPARE_CANDIDATES: 'skillproof_compare_candidates_v1',
};

export function AppDataProvider({ children }) {
  const { addNotification, resetNotifications } = useNotifications();

  // Load state or defaults
  const [candidates, setCandidates] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CANDIDATES);
    return saved ? JSON.parse(saved) : initialCandidates;
  });

  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    return saved ? JSON.parse(saved) : initialProjects;
  });

  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REVIEWS);
    return saved ? JSON.parse(saved) : initialReviews;
  });

  const [assessments, setAssessments] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ASSESSMENTS);
    return saved ? JSON.parse(saved) : initialAssessments;
  });

  const [reports, setReports] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REPORTS);
    return saved ? JSON.parse(saved) : initialReports;
  });

  const [activity, setActivity] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ACTIVITY);
    return saved ? JSON.parse(saved) : initialActivity;
  });

  const [savedCandidateIds, setSavedCandidateIds] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SAVED_CANDIDATES);
    return saved ? JSON.parse(saved) : ["cand-1", "cand-2"];
  });

  const [compareCandidateIds, setCompareCandidateIds] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.COMPARE_CANDIDATES);
    return saved ? JSON.parse(saved) : ["cand-1", "cand-2"];
  });

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CANDIDATES, JSON.stringify(candidates));
  }, [candidates]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ASSESSMENTS, JSON.stringify(assessments));
  }, [assessments]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ACTIVITY, JSON.stringify(activity));
  }, [activity]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SAVED_CANDIDATES, JSON.stringify(savedCandidateIds));
  }, [savedCandidateIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COMPARE_CANDIDATES, JSON.stringify(compareCandidateIds));
  }, [compareCandidateIds]);

  // Attempt to synchronize initial state from backend REST API
  useEffect(() => {
    let isMounted = true;
    async function syncFromBackend() {
      try {
        const [projRes, candRes, revRes, repRes] = await Promise.allSettled([
          api.get('/projects'),
          api.get('/candidates'),
          api.get('/reviews'),
          api.get('/reports')
        ]);

        if (!isMounted) return;

        if (projRes.status === 'fulfilled' && projRes.value?.data?.projects) {
          setProjects(projRes.value.data.projects);
        }
        if (candRes.status === 'fulfilled' && candRes.value?.data?.candidates) {
          setCandidates(candRes.value.data.candidates);
        }
        if (revRes.status === 'fulfilled' && revRes.value?.data?.reviews) {
          setReviews(revRes.value.data.reviews);
        }
        if (repRes.status === 'fulfilled' && repRes.value?.data?.reports) {
          setReports(repRes.value.data.reports);
        }
      } catch (err) {
        // Backend not yet running; using persisted state
      }
    }
    syncFromBackend();
    return () => { isMounted = false; };
  }, []);

  // Activity logger helper
  const logActivity = (action, details, user = "Alex Morgan", role = "Candidate", category = "Project", targetId = "") => {
    const newAct = {
      id: `act-${Date.now()}`,
      timestamp: 'Just now',
      user,
      role,
      action,
      details,
      category,
      targetId
    };
    setActivity(prev => [newAct, ...prev]);
  };

  // Candidate Profile Actions
  const updateCandidateProfile = (candidateId, updates) => {
    setCandidates(prev =>
      prev.map(c => (c.id === candidateId ? { ...c, ...updates } : c))
    );
    logActivity("Updated Profile", `Updated profile information for candidate`, updates.name || "Candidate", "Candidate", "Profile", candidateId);
  };

  // Project Actions
  const createProject = (projectData) => {
    const newId = `proj-${Date.now()}`;
    const newProject = {
      id: newId,
      submittedAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      status: projectData.status || "Draft",
      evidenceLinks: projectData.evidenceLinks || [],
      technologies: projectData.technologies || [],
      ...projectData
    };

    setProjects(prev => [newProject, ...prev]);

    // If submitted, create reviewer assignment automatically
    if (newProject.status === "Submitted") {
      const newReviewItem = {
        id: `rev-item-${Date.now()}`,
        projectId: newId,
        candidateId: newProject.candidateId,
        candidateName: newProject.candidateName,
        projectTitle: newProject.title,
        technologies: newProject.technologies,
        reviewerId: "rev-1",
        reviewerName: "Jordan Lee",
        reviewerTitle: "Principal Distributed Systems Architect",
        status: "Pending",
        assignedDate: new Date().toISOString().split('T')[0],
        completedDate: null,
        rubric: {
          codeQuality: 0,
          technicalUnderstanding: 0,
          problemSolving: 0,
          projectFunctionality: 0,
          evidenceQuality: 0,
          communication: 0
        },
        totalScore: 0,
        percentage: 0,
        strengths: [],
        areasForImprovement: [],
        overallFeedback: "",
        reportId: null
      };
      setReviews(prev => [newReviewItem, ...prev]);

      addNotification({
        userId: "rev-1",
        targetRole: "Reviewer",
        type: "assignment_new",
        title: "New Submission for Review",
        message: `${newProject.candidateName} submitted '${newProject.title}' for verification.`,
        link: `/reviewer/projects/${newId}`,
        category: "Assignment"
      });

      addNotification({
        userId: newProject.candidateId,
        targetRole: "Candidate",
        type: "project_submitted",
        title: "Project Submitted for Verification",
        message: `'${newProject.title}' has been queued for peer reviewer evaluation.`,
        link: `/candidate/projects/${newId}`,
        category: "Project"
      });
    }

    // Update candidate project count
    setCandidates(prev =>
      prev.map(c =>
        c.id === newProject.candidateId
          ? { ...c, projectCount: (c.projectCount || 0) + 1 }
          : c
      )
    );

    logActivity("Created Project", `Added new project '${newProject.title}'`, newProject.candidateName, "Candidate", "Project", newId);

    // Backend REST API synchronization
    api.post('/projects', {
      title: newProject.title,
      description: newProject.description,
      technologies: newProject.technologies,
      githubUrl: newProject.githubUrl,
      liveDemoUrl: newProject.liveDemoUrl,
      evidenceLinks: newProject.evidenceLinks,
      status: newProject.status
    }).catch(err => console.debug('[Backend API] Fallback for createProject:', err.message));

    return newProject;
  };

  const updateProject = (projectId, updates) => {
    setProjects(prev =>
      prev.map(p =>
        p.id === projectId
          ? { ...p, ...updates, updatedAt: new Date().toISOString().split('T')[0] }
          : p
      )
    );
    api.put(`/projects/${projectId}`, updates).catch(err => console.debug('[Backend API] Fallback for updateProject:', err.message));
  };

  const deleteProject = (projectId) => {
    const proj = projects.find(p => p.id === projectId);
    setProjects(prev => prev.filter(p => p.id !== projectId));
    if (proj) {
      setCandidates(prev =>
        prev.map(c =>
          c.id === proj.candidateId
            ? { ...c, projectCount: Math.max(0, (c.projectCount || 1) - 1) }
            : c
        )
      );
    }
    api.delete(`/projects/${projectId}`).catch(err => console.debug('[Backend API] Fallback for deleteProject:', err.message));
  };

  const submitProject = (projectId) => {
    const proj = projects.find(p => p.id === projectId);
    if (!proj) return;

    updateProject(projectId, { status: "Submitted" });
    api.post(`/projects/${projectId}/submit`).catch(err => console.debug('[Backend API] Fallback for submitProject:', err.message));

    // Create review item if not existing
    const existingReview = reviews.find(r => r.projectId === projectId);
    if (!existingReview) {
      const newReviewItem = {
        id: `rev-item-${Date.now()}`,
        projectId: projectId,
        candidateId: proj.candidateId,
        candidateName: proj.candidateName,
        projectTitle: proj.title,
        technologies: proj.technologies,
        reviewerId: "rev-1",
        reviewerName: "Jordan Lee",
        reviewerTitle: "Principal Distributed Systems Architect",
        status: "Pending",
        assignedDate: new Date().toISOString().split('T')[0],
        completedDate: null,
        rubric: {
          codeQuality: 0,
          technicalUnderstanding: 0,
          problemSolving: 0,
          projectFunctionality: 0,
          evidenceQuality: 0,
          communication: 0
        },
        totalScore: 0,
        percentage: 0,
        strengths: [],
        areasForImprovement: [],
        overallFeedback: "",
        reportId: null
      };
      setReviews(prev => [newReviewItem, ...prev]);
    } else {
      setReviews(prev =>
        prev.map(r => (r.projectId === projectId ? { ...r, status: "Pending" } : r))
      );
    }

    addNotification({
      userId: "rev-1",
      targetRole: "Reviewer",
      type: "assignment_new",
      title: "Project Submitted",
      message: `${proj.candidateName} submitted '${proj.title}'.`,
      link: `/reviewer/projects/${projectId}`,
      category: "Assignment"
    });

    addNotification({
      userId: proj.candidateId,
      targetRole: "Candidate",
      type: "project_submitted",
      title: "Project Submitted",
      message: `'${proj.title}' is now in the review queue.`,
      link: `/candidate/projects/${projectId}`,
      category: "Project"
    });

    logActivity("Submitted Project", `Submitted '${proj.title}' for evaluation`, proj.candidateName, "Candidate", "Project", projectId);
  };

  // Assessment & Technical Question Actions
  const submitAssessmentAnswer = (assessmentId, questionId, answer) => {
    setAssessments(prev =>
      prev.map(asm => {
        if (asm.id === assessmentId || asm.projectId === assessmentId) {
          return {
            ...asm,
            submittedAnswersAt: new Date().toISOString().split('T')[0],
            questions: asm.questions.map(q =>
              q.id === questionId ? { ...q, candidateAnswer: answer, status: "Submitted" } : q
            )
          };
        }
        return asm;
      })
    );

    addNotification({
      userId: "rev-1",
      targetRole: "Reviewer",
      type: "answer_submitted",
      title: "Technical Question Answered",
      message: "Candidate updated technical answers for review.",
      link: `/reviewer/questions`,
      category: "Assessment"
    });

    logActivity("Answered Question", `Candidate submitted technical answer for question #${questionId}`, "Candidate", "Candidate", "Assessment", assessmentId);

    api.post(`/assessments/${assessmentId}/answers`, { questionId, answer })
      .catch(err => console.debug('[Backend API] Fallback for submitAssessmentAnswer:', err.message));
  };

  const addAssessmentQuestion = (assessmentId, questionData) => {
    const newQ = {
      id: `q-${Date.now()}`,
      type: questionData.type || "Technical Explanation",
      question: questionData.question,
      candidateAnswer: "",
      reviewerFeedback: "",
      score: 0,
      status: "Unanswered"
    };

    setAssessments(prev =>
      prev.map(asm => {
        if (asm.id === assessmentId || asm.projectId === assessmentId) {
          return {
            ...asm,
            questions: [...asm.questions, newQ]
          };
        }
        return asm;
      })
    );

    logActivity("Added Technical Question", `Reviewer added question: ${questionData.question.slice(0, 40)}...`, "Jordan Lee", "Reviewer", "Assessment", assessmentId);

    api.post(`/assessments/${assessmentId}/questions`, questionData)
      .catch(err => console.debug('[Backend API] Fallback for addAssessmentQuestion:', err.message));

    return newQ;
  };

  // Review Actions
  const saveReviewDraft = (reviewId, updates) => {
    const totalScore = updates.rubric
      ? Object.values(updates.rubric).reduce((a, b) => Number(a) + Number(b), 0)
      : 0;
    const percentage = Math.round((totalScore / 30) * 100);

    setReviews(prev =>
      prev.map(r =>
        r.id === reviewId
          ? {
              ...r,
              ...updates,
              totalScore,
              percentage,
              status: "In Progress"
            }
          : r
      )
    );

    logActivity("Saved Review Draft", `Saved rubric draft for evaluation #${reviewId}`, "Jordan Lee", "Reviewer", "Review", reviewId);

    api.put(`/reviews/${reviewId}/draft`, updates)
      .catch(err => console.debug('[Backend API] Fallback for saveReviewDraft:', err.message));
  };

  const requestChangesReview = (reviewId, feedbackText) => {
    const review = reviews.find(r => r.id === reviewId);
    if (!review) return;

    setReviews(prev =>
      prev.map(r =>
        r.id === reviewId
          ? { ...r, status: "Changes Requested", overallFeedback: feedbackText }
          : r
      )
    );

    // Update project status
    updateProject(review.projectId, { status: "Changes Requested" });

    addNotification({
      userId: review.candidateId,
      targetRole: "Candidate",
      type: "changes_requested",
      title: "Changes Requested on Project",
      message: `Reviewer requested revisions on '${review.projectTitle}': ${feedbackText.slice(0, 60)}...`,
      link: `/candidate/projects/${review.projectId}`,
      category: "Review"
    });

    logActivity("Requested Changes", `Requested revisions on '${review.projectTitle}'`, "Jordan Lee", "Reviewer", "Review", reviewId);

    api.post(`/reviews/${reviewId}/request-changes`, { feedback: feedbackText })
      .catch(err => console.debug('[Backend API] Fallback for requestChangesReview:', err.message));
  };

  const publishEvaluation = (reviewId, evaluationData) => {
    const review = reviews.find(r => r.id === reviewId);
    if (!review) return;

    const rubric = evaluationData.rubric || review.rubric;
    const totalScore = Object.values(rubric).reduce((a, b) => Number(a) + Number(b), 0);
    const percentage = Math.round((totalScore / 30) * 100);
    const reportId = `rep-${Date.now()}`;
    const pubDate = new Date().toISOString().split('T')[0];

    const proj = projects.find(p => p.id === review.projectId);

    // Create Report
    const newReport = {
      id: reportId,
      candidateId: review.candidateId,
      candidateName: review.candidateName,
      candidateAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
      candidateHeadline: "Full-Stack & Systems Engineer",
      projectId: review.projectId,
      projectTitle: review.projectTitle,
      projectDescription: proj?.description || "Technical project evaluated on SkillProof.",
      technologies: proj?.technologies || review.technologies || [],
      githubUrl: proj?.githubUrl || "https://github.com/skillproof",
      liveDemoUrl: proj?.liveDemoUrl || "",
      evidenceLinks: proj?.evidenceLinks || [],
      reviewerId: review.reviewerId,
      reviewerName: review.reviewerName,
      reviewerTitle: review.reviewerTitle,
      publishedAt: pubDate,
      totalScore: totalScore,
      percentage: percentage,
      rubric: rubric,
      strengths: evaluationData.strengths || review.strengths || [],
      areasForImprovement: evaluationData.areasForImprovement || review.areasForImprovement || [],
      overallFeedback: evaluationData.overallFeedback || review.overallFeedback || "Evaluation completed successfully.",
      questionsAndAnswers: [],
      isPublic: true
    };

    setReports(prev => [newReport, ...prev]);

    // Update review item
    setReviews(prev =>
      prev.map(r =>
        r.id === reviewId
          ? {
              ...r,
              status: "Completed",
              completedDate: pubDate,
              totalScore,
              percentage,
              reportId,
              rubric,
              strengths: newReport.strengths,
              areasForImprovement: newReport.areasForImprovement,
              overallFeedback: newReport.overallFeedback
            }
          : r
      )
    );

    // Update Project status
    updateProject(review.projectId, { status: "Reviewed", reportId: reportId });

    // Update Candidate stats
    setCandidates(prev =>
      prev.map(c => {
        if (c.id === review.candidateId) {
          const newReportCount = (c.publishedReportsCount || 0) + 1;
          const currentTop = c.topScore || 0;
          return {
            ...c,
            publishedReportsCount: newReportCount,
            topScore: Math.max(currentTop, totalScore),
            topScorePercentage: Math.max(c.topScorePercentage || 0, percentage)
          };
        }
        return c;
      })
    );

    // Add Notifications
    addNotification({
      userId: review.candidateId,
      targetRole: "Candidate",
      type: "report_published",
      title: "Evaluation Report Published",
      message: `Your project '${review.projectTitle}' received a verified score of ${totalScore}/30 (${percentage}%).`,
      link: `/reports/${reportId}`,
      category: "Assessment"
    });

    addNotification({
      userId: "rec-1",
      targetRole: "Recruiter",
      type: "new_candidate_report",
      title: "New Demonstration Report",
      message: `${review.candidateName} completed an evaluation for '${review.projectTitle}' (${percentage}%).`,
      link: `/reports/${reportId}`,
      category: "Talent"
    });

    logActivity("Published Evaluation", `Published assessment report for '${review.projectTitle}' (${totalScore}/30)`, review.reviewerName, "Reviewer", "Evaluation", reportId);

    api.post(`/reviews/${reviewId}/publish`, evaluationData)
      .catch(err => console.debug('[Backend API] Fallback for publishEvaluation:', err.message));

    return newReport;
  };

  // Recruiter saved candidates & comparison
  const toggleSaveCandidate = (candId) => {
    setSavedCandidateIds(prev => {
      const exists = prev.includes(candId);
      const next = exists ? prev.filter(id => id !== candId) : [...prev, candId];
      return next;
    });
  };

  const addToCompare = (candId) => {
    if (compareCandidateIds.includes(candId)) return;
    if (compareCandidateIds.length >= 3) {
      alert("You can compare a maximum of 3 candidates simultaneously.");
      return;
    }
    setCompareCandidateIds(prev => [...prev, candId]);
  };

  const removeFromCompare = (candId) => {
    setCompareCandidateIds(prev => prev.filter(id => id !== candId));
  };

  const clearCompare = () => {
    setCompareCandidateIds([]);
  };

  // Reset all state to prototype defaults
  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEYS.CANDIDATES);
    localStorage.removeItem(STORAGE_KEYS.PROJECTS);
    localStorage.removeItem(STORAGE_KEYS.REVIEWS);
    localStorage.removeItem(STORAGE_KEYS.ASSESSMENTS);
    localStorage.removeItem(STORAGE_KEYS.REPORTS);
    localStorage.removeItem(STORAGE_KEYS.ACTIVITY);
    localStorage.removeItem(STORAGE_KEYS.SAVED_CANDIDATES);
    localStorage.removeItem(STORAGE_KEYS.COMPARE_CANDIDATES);

    setCandidates(initialCandidates);
    setProjects(initialProjects);
    setReviews(initialReviews);
    setAssessments(initialAssessments);
    setReports(initialReports);
    setActivity(initialActivity);
    setSavedCandidateIds(["cand-1", "cand-2"]);
    setCompareCandidateIds(["cand-1", "cand-2"]);
    resetNotifications();
  };

  return (
    <AppDataContext.Provider
      value={{
        candidates,
        projects,
        reviews,
        assessments,
        reports,
        activity,
        savedCandidateIds,
        compareCandidateIds,
        updateCandidateProfile,
        createProject,
        updateProject,
        deleteProject,
        submitProject,
        submitAssessmentAnswer,
        addAssessmentQuestion,
        saveReviewDraft,
        requestChangesReview,
        publishEvaluation,
        toggleSaveCandidate,
        addToCompare,
        removeFromCompare,
        clearCompare,
        resetDemoData
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (!context) throw new Error('useAppData must be used within AppDataProvider');
  return context;
}
