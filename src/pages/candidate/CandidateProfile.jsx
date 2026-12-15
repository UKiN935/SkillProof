import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../components/common/Toast';
import { AppShell } from '../../components/layout/AppShell';
import { Button } from '../../components/common/Button';
import { Input, Textarea } from '../../components/common/Input';
import { Modal } from '../../components/common/Modal';
import { Badge, StatusBadge } from '../../components/common/Badge';
import {
  User,
  Globe,
  MapPin,
  GraduationCap,
  Edit3,
  ExternalLink,
  Award,
  CheckCircle2,
  FolderGit2,
  FileText
} from 'lucide-react';
import { Github } from '../../components/common/Icons';

export function CandidateProfile() {
  const { currentUser } = useAuthDemo();
  const { candidates, updateCandidateProfile, projects, reports } = useAppData();
  const { addToast } = useToast();

  const candidateId = currentUser?.candidateId || "cand-1";
  const profile = candidates.find(c => c.id === candidateId) || candidates[0];

  const myProjects = projects.filter(p => p.candidateId === candidateId);
  const myReports = reports.filter(r => r.candidateId === candidateId);

  // Edit Modal State
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: profile.name,
    headline: profile.headline,
    bio: profile.bio,
    location: profile.location || "San Francisco, CA",
    education: profile.education || "B.S. in Computer Science",
    githubUrl: profile.githubUrl || "",
    portfolioUrl: profile.portfolioUrl || "",
    skills: profile.skills.join(', ')
  });

  const handleSave = (e) => {
    e.preventDefault();
    const updatedSkills = formData.skills
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    updateCandidateProfile(candidateId, {
      name: formData.name,
      headline: formData.headline,
      bio: formData.bio,
      location: formData.location,
      education: formData.education,
      githubUrl: formData.githubUrl,
      portfolioUrl: formData.portfolioUrl,
      skills: updatedSkills
    });

    setIsEditing(false);
    addToast({
      title: "Profile Updated",
      message: "Your developer profile was successfully saved.",
      type: "success"
    });
  };

  return (
    <AppShell pageTitle="Candidate Profile">
      <div className="space-y-8 max-w-5xl mx-auto">
        {/* Profile Card Header */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#11151D] border border-[#252C39] relative">
          <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border border-[#343D4D] shadow-lg"
              />
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-2xl font-bold text-[#F3F5F9]">{profile.name}</h1>
                  <span className="px-2 py-0.5 rounded-full bg-[#55C99A]/15 text-[#55C99A] text-xs font-mono font-bold border border-[#55C99A]/30">
                    Verified Candidate
                  </span>
                </div>
                <p className="text-sm text-[#6487FF] font-medium">{profile.headline}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-[#778397] pt-1">
                  {profile.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {profile.location}
                    </span>
                  )}
                  {profile.education && (
                    <span className="flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5" /> {profile.education}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 self-stretch sm:self-auto">
              <Button
                variant="outline"
                size="sm"
                icon={Edit3}
                onClick={() => {
                  setFormData({
                    name: profile.name,
                    headline: profile.headline,
                    bio: profile.bio,
                    location: profile.location || "",
                    education: profile.education || "",
                    githubUrl: profile.githubUrl || "",
                    portfolioUrl: profile.portfolioUrl || "",
                    skills: profile.skills.join(', ')
                  });
                  setIsEditing(true);
                }}
              >
                Edit Profile
              </Button>
              <Link to={`/candidates/${profile.id}`}>
                <Button variant="secondary" size="sm" iconRight={ExternalLink}>
                  Public View
                </Button>
              </Link>
            </div>
          </div>

          {/* Bio */}
          <div className="mt-6 pt-6 border-t border-[#252C39]">
            <h3 className="text-xs font-semibold text-[#778397] uppercase tracking-wider mb-2">
              Engineering Biography
            </h3>
            <p className="text-xs sm:text-sm text-[#A3ADBD] leading-relaxed max-w-3xl">
              {profile.bio}
            </p>
          </div>

          {/* Links & Skills */}
          <div className="mt-6 pt-6 border-t border-[#252C39] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {profile.skills.map(s => (
                <span
                  key={s}
                  className="px-2.5 py-1 text-xs font-mono rounded-md bg-[#171C26] text-[#A3ADBD] border border-[#252C39]"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 text-xs text-[#778397]">
              {profile.githubUrl && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-[#A3ADBD] hover:text-[#F3F5F9] transition-colors"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
              )}
              {profile.portfolioUrl && (
                <a
                  href={profile.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-[#6487FF] hover:underline transition-colors"
                >
                  <Globe className="w-4 h-4" /> Portfolio
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Candidate Projects Portfolio */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#F3F5F9] flex items-center gap-2">
              <FolderGit2 className="w-4 h-4 text-[#6487FF]" />
              Project Portfolio ({myProjects.length})
            </h2>
            <Link to="/candidate/projects/new">
              <Button size="xs" variant="primary">
                + Add Project
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myProjects.map(proj => (
              <div
                key={proj.id}
                className="p-5 rounded-xl bg-[#11151D] border border-[#252C39] space-y-3"
              >
                <div className="flex items-start justify-between">
                  <Badge variant="blue" size="xs">{proj.category}</Badge>
                  <StatusBadge status={proj.status} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-[#F3F5F9]">{proj.title}</h3>
                  <p className="text-xs text-[#778397] mt-1 line-clamp-2">{proj.description}</p>
                </div>
                <div className="flex flex-wrap gap-1">
                  {proj.technologies.slice(0, 4).map(t => (
                    <span key={t} className="px-1.5 py-0.5 text-[10px] rounded bg-[#171C26] text-[#A3ADBD]">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="pt-2 border-t border-[#252C39] flex justify-end">
                  <Link to={`/candidate/projects/${proj.id}`}>
                    <Button size="xs" variant="ghost" iconRight={ExternalLink}>
                      Inspect Details
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Published Reports Showcase */}
        {myReports.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-base font-bold text-[#F3F5F9] flex items-center gap-2">
              <Award className="w-4 h-4 text-[#55C99A]" />
              Published Demonstration Reports ({myReports.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myReports.map(rep => (
                <div
                  key={rep.id}
                  className="p-5 rounded-xl bg-[#11151D] border border-[#55C99A]/30 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#55C99A] font-mono font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Published Report
                    </span>
                    <span className="text-sm font-mono font-bold text-[#F3F5F9]">
                      {rep.totalScore}/30 ({rep.percentage}%)
                    </span>
                  </div>
                  <h3 className="font-semibold text-sm text-[#F3F5F9]">{rep.projectTitle}</h3>
                  <p className="text-xs text-[#A3ADBD] italic line-clamp-2">
                    "{rep.overallFeedback}"
                  </p>
                  <div className="pt-2 border-t border-[#252C39] flex items-center justify-between text-[11px] text-[#778397]">
                    <span>Evaluator: {rep.reviewerName}</span>
                    <Link to={`/reports/${rep.id}`}>
                      <Button size="xs" variant="outline">
                        View Report
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Edit Profile Modal */}
        <Modal
          isOpen={isEditing}
          onClose={() => setIsEditing(false)}
          title="Edit Candidate Profile"
          description="Update your public engineering profile information."
          footer={
            <>
              <Button variant="ghost" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleSave}>
                Save Profile
              </Button>
            </>
          }
        >
          <form onSubmit={handleSave} className="space-y-4">
            <Input
              label="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <Input
              label="Professional Headline"
              value={formData.headline}
              onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
            />
            <Textarea
              label="Engineering Bio"
              rows={3}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
              <Input
                label="Education"
                value={formData.education}
                onChange={(e) => setFormData({ ...formData, education: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="GitHub URL"
                value={formData.githubUrl}
                onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
              />
              <Input
                label="Portfolio URL"
                value={formData.portfolioUrl}
                onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
              />
            </div>
            <Input
              label="Technical Skills (comma-separated)"
              value={formData.skills}
              onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
            />
          </form>
        </Modal>
      </div>
    </AppShell>
  );
}
