import { hashPassword } from '../utils/cryptoUtil.js';
import { initialCandidates } from '../../src/data/candidates.js';
import { initialProjects } from '../../src/data/projects.js';
import { initialReviews } from '../../src/data/reviews.js';
import { initialAssessments } from '../../src/data/assessments.js';
import { initialReports } from '../../src/data/reports.js';
import { initialNotifications } from '../../src/data/notifications.js';
import { initialActivity } from '../../src/data/activity.js';

export function getSeedData() {
  const defaultPassword = 'demo-password-123';
  const defaultHash = hashPassword(defaultPassword);

  // 1. Build Users
  const candidateUsers = initialCandidates.map(c => ({
    id: c.id,
    name: c.name,
    email: c.email,
    passwordHash: defaultHash,
    role: 'Candidate',
    headline: c.headline,
    bio: c.bio,
    avatar: c.avatar,
    location: c.location,
    education: c.education,
    githubUrl: c.githubUrl,
    portfolioUrl: c.portfolioUrl,
    skills: c.skills,
    projectCount: c.projectCount || 0,
    publishedReportsCount: c.publishedReportsCount || 0,
    topScore: c.topScore || 0,
    topScorePercentage: c.topScorePercentage || 0,
    status: c.status || 'Active',
    createdAt: '2025-01-15T00:00:00.000Z'
  }));

  const staffUsers = [
    {
      id: 'rev-1',
      name: 'Jordan Lee',
      email: 'jordan.lee@demo.skillproof.dev',
      passwordHash: defaultHash,
      role: 'Reviewer',
      headline: 'Principal Distributed Systems Architect',
      bio: 'Senior evaluator specializing in distributed consensus, low-latency architectures, and fault-tolerant cloud microservices.',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250',
      location: 'San Francisco, CA',
      education: 'Ph.D. in Computer Science, Stanford',
      githubUrl: 'https://github.com/jordanlee-eval',
      portfolioUrl: 'https://jordanlee.dev',
      skills: ['Go', 'Rust', 'Raft', 'Kubernetes', 'eBPF', 'Architecture Review'],
      projectCount: 0,
      publishedReportsCount: 8,
      topScore: 30,
      topScorePercentage: 100,
      status: 'Active',
      createdAt: '2025-01-01T00:00:00.000Z'
    },
    {
      id: 'rev-2',
      name: 'Taylor Brooks',
      email: 'taylor.brooks@demo.skillproof.dev',
      passwordHash: defaultHash,
      role: 'Reviewer',
      headline: 'Staff Frontend & Performance Lead',
      bio: 'Specialist in WebGL shader pipelines, micro-frontends, rendering optimization, and zero-latency canvas visualizers.',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250',
      location: 'Seattle, WA',
      education: 'M.S. in Software Engineering, Carnegie Mellon',
      githubUrl: 'https://github.com/taylorbrooks-eval',
      portfolioUrl: 'https://brooks.tech',
      skills: ['React', 'TypeScript', 'WebGL', 'WebAssembly', 'Performance Optimization'],
      projectCount: 0,
      publishedReportsCount: 6,
      topScore: 29,
      topScorePercentage: 97,
      status: 'Active',
      createdAt: '2025-01-05T00:00:00.000Z'
    },
    {
      id: 'rec-1',
      name: 'Taylor Brooks (Recruiter)',
      email: 'recruiter@demo.skillproof.dev',
      passwordHash: defaultHash,
      role: 'Recruiter',
      headline: 'Senior Technical Talent Lead',
      bio: 'Discovering evidence-backed engineering talent for venture-backed cloud infrastructure companies.',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
      location: 'New York, NY',
      education: 'B.A. in Organizational Psychology, NYU',
      githubUrl: '',
      portfolioUrl: 'https://skillproof.dev/recruiter',
      skills: ['Talent Sourcing', 'Technical Assessment', 'Systems Engineering Recruiting'],
      projectCount: 0,
      publishedReportsCount: 0,
      topScore: 0,
      topScorePercentage: 0,
      status: 'Active',
      createdAt: '2025-01-08T00:00:00.000Z'
    },
    {
      id: 'admin-1',
      name: 'Demo Admin',
      email: 'admin@demo.skillproof.dev',
      passwordHash: defaultHash,
      role: 'Admin',
      headline: 'Platform Operations & Moderation Lead',
      bio: 'System administrator overseeing platform integrity, reviewer credentials, and evidence audits.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=250',
      location: 'Austin, TX',
      education: 'B.S. in Cybersecurity, UT Austin',
      githubUrl: 'https://github.com/skillproof-admin',
      portfolioUrl: 'https://admin.skillproof.dev',
      skills: ['Platform Governance', 'Audit Trail', 'Security Compliance'],
      projectCount: 0,
      publishedReportsCount: 0,
      topScore: 0,
      topScorePercentage: 0,
      status: 'Active',
      createdAt: '2025-01-01T00:00:00.000Z'
    }
  ];

  return {
    users: [...candidateUsers, ...staffUsers],
    projects: initialProjects,
    reviews: initialReviews,
    assessments: initialAssessments,
    reports: initialReports,
    notifications: initialNotifications,
    auditLogs: initialActivity,
    sessions: [
      {
        id: 'sess-demo-candidate',
        token: 'demo-token-alex-candidate-st1',
        userId: 'cand-1',
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString()
      },
      {
        id: 'sess-demo-reviewer',
        token: 'demo-token-jordan-reviewer-st1',
        userId: 'rev-1',
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString()
      },
      {
        id: 'sess-demo-recruiter',
        token: 'demo-token-taylor-recruiter-st1',
        userId: 'rec-1',
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString()
      },
      {
        id: 'sess-demo-admin',
        token: 'demo-token-admin-st1',
        userId: 'admin-1',
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString()
      }
    ]
  };
}
