import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../components/common/Toast';
import { AppShell } from '../../components/layout/AppShell';
import { Button } from '../../components/common/Button';
import { Input, Textarea, Select } from '../../components/common/Input';
import { Badge } from '../../components/common/Badge';
import {
  FolderGit2,
  Globe,
  Link as LinkIcon,
  Plus,
  Trash2,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  Info
} from 'lucide-react';
import { Github } from '../../components/common/Icons';

export function ProjectSubmission() {
  const { currentUser } = useAuthDemo();
  const { createProject } = useAppData();
  const { addToast } = useToast();
  const navigate = useNavigate();

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Systems');
  const [techInput, setTechInput] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [liveDemoUrl, setLiveDemoUrl] = useState('');
  const [individualContribution, setIndividualContribution] = useState('');
  const [challengesAndSolutions, setChallengesAndSolutions] = useState('');

  // Evidence Links
  const [evidenceLinks, setEvidenceLinks] = useState([
    { label: 'Jepsen Verification Logs', url: 'https://gist.github.com/alexmorgan/jepsen', desc: 'Linearizable verification test logs' }
  ]);

  const [errors, setErrors] = useState({});

  const addEvidenceLink = () => {
    setEvidenceLinks([...evidenceLinks, { label: '', url: '', desc: '' }]);
  };

  const removeEvidenceLink = (index) => {
    setEvidenceLinks(evidenceLinks.filter((_, idx) => idx !== index));
  };

  const updateEvidenceLink = (index, field, value) => {
    const next = [...evidenceLinks];
    next[index][field] = value;
    setEvidenceLinks(next);
  };

  const validate = () => {
    const errs = {};
    if (!title.trim()) errs.title = "Project title is required.";
    if (!description.trim() || description.length < 20) {
      errs.description = "Please provide a detailed description (at least 20 characters).";
    }
    if (!techInput.trim()) errs.techInput = "Enter at least one technology tag.";
    if (githubUrl && !githubUrl.startsWith('http')) {
      errs.githubUrl = "Please provide a valid URL starting with https://";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSaveOrSubmit = (status) => {
    if (!validate()) {
      addToast({
        title: "Validation Error",
        message: "Please review the highlighted fields.",
        type: "error"
      });
      return;
    }

    const technologies = techInput
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

    const newProject = createProject({
      candidateId: currentUser?.candidateId || "cand-1",
      candidateName: currentUser?.name || "Alex Morgan",
      title,
      description,
      category,
      technologies,
      githubUrl,
      liveDemoUrl,
      evidenceLinks: evidenceLinks.filter(e => e.label && e.url),
      individualContribution,
      challengesAndSolutions,
      status
    });

    addToast({
      title: status === 'Submitted' ? "Project Submitted for Verification" : "Draft Saved",
      message: status === 'Submitted'
        ? `'${title}' has been queued for reviewer evaluation.`
        : `'${title}' has been saved to your drafts.`,
      type: "success"
    });

    navigate('/candidate/projects');
  };

  return (
    <AppShell pageTitle="Submit Project">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Back Link */}
        <Link
          to="/candidate/projects"
          className="inline-flex items-center gap-1.5 text-xs text-[#778397] hover:text-[#F3F5F9] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to My Projects
        </Link>

        {/* Header */}
        <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] text-left">
          <Badge variant="blue" size="sm">EVIDENCE SUBMISSION</Badge>
          <h1 className="text-2xl font-bold text-[#F3F5F9] mt-2">
            Submit a Technical Project
          </h1>
          <p className="text-xs text-[#A3ADBD] mt-1.5 leading-relaxed">
            Provide the code repository, architecture details, and verifiable evidence of your work. Reviewers evaluate your submission against our six standardized criteria.
          </p>
        </div>

        {/* Main Form */}
        <div className="space-y-6 text-left">
          {/* Section 1: Overview */}
          <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-4">
            <h3 className="text-sm font-semibold text-[#F3F5F9] border-b border-[#252C39] pb-3">
              1. Project Overview & Scope
            </h3>

            <Input
              label="Project Title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. VortexKV: Distributed Raft Key-Value Engine"
              error={errors.title}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Primary Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Systems">Systems & Distributed Engines</option>
                <option value="Full-stack">Full-Stack Application</option>
                <option value="Frontend">Frontend Architecture & UI</option>
                <option value="Backend">Cloud-Native Backend & Microservices</option>
                <option value="Machine Learning">Applied Machine Learning & MLOps</option>
                <option value="Mobile">Mobile Application (Flutter / Native)</option>
                <option value="Developer Tools">Developer Tooling & CLI</option>
                <option value="Open Source">Open-Source Contribution</option>
              </Select>

              <Input
                label="Technologies (comma-separated)"
                required
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                placeholder="e.g. Go, Raft, gRPC, Docker, Prometheus"
                error={errors.techInput}
                helperText="Comma-separated tags representing your tech stack"
              />
            </div>

            <Textarea
              label="Description & Problem Solved"
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what the system accomplishes, why it was built, its primary features, and runtime architecture..."
              error={errors.description}
            />
          </div>

          {/* Section 2: Links & Evidence */}
          <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-4">
            <h3 className="text-sm font-semibold text-[#F3F5F9] border-b border-[#252C39] pb-3 flex items-center justify-between">
              <span>2. Code Repositories & Live Evidence</span>
              <span className="text-[11px] text-[#778397] font-normal">Primary Sources</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="GitHub Repository URL"
                icon={Github}
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/username/project"
                error={errors.githubUrl}
              />
              <Input
                label="Live Demo / Deployment URL"
                icon={Globe}
                value={liveDemoUrl}
                onChange={(e) => setLiveDemoUrl(e.target.value)}
                placeholder="https://myproject.demo.dev"
              />
            </div>

            {/* Evidence Links Repeater */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-[#A3ADBD]">
                  Supporting Evidence Links (Flamegraphs, Jepsen logs, benchmarks)
                </label>
                <button
                  type="button"
                  onClick={addEvidenceLink}
                  className="text-xs text-[#6487FF] hover:underline flex items-center gap-1 font-medium"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Link
                </button>
              </div>

              {evidenceLinks.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#0D1017] border border-[#252C39] space-y-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Evidence Label (e.g. Jepsen Chaos Logs)"
                      value={item.label}
                      onChange={(e) => updateEvidenceLink(idx, 'label', e.target.value)}
                      className="bg-[#171C26] border border-[#252C39] rounded-lg px-2.5 py-1.5 text-xs text-[#F3F5F9] outline-none"
                    />
                    <input
                      type="url"
                      placeholder="https://gist.github.com/... or benchmark URL"
                      value={item.url}
                      onChange={(e) => updateEvidenceLink(idx, 'url', e.target.value)}
                      className="bg-[#171C26] border border-[#252C39] rounded-lg px-2.5 py-1.5 text-xs text-[#F3F5F9] outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Short note explaining what this proves..."
                      value={item.desc}
                      onChange={(e) => updateEvidenceLink(idx, 'desc', e.target.value)}
                      className="flex-1 bg-[#171C26] border border-[#252C39] rounded-lg px-2.5 py-1.5 text-xs text-[#A3ADBD] outline-none"
                    />
                    {evidenceLinks.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeEvidenceLink(idx)}
                        className="p-1.5 text-[#778397] hover:text-[#F07883]"
                        title="Remove evidence link"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Technical Reflection */}
          <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-4">
            <h3 className="text-sm font-semibold text-[#F3F5F9] border-b border-[#252C39] pb-3">
              3. Engineering Contributions & Hurdles
            </h3>

            <Textarea
              label="Individual Contribution"
              rows={3}
              value={individualContribution}
              onChange={(e) => setIndividualContribution(e.target.value)}
              placeholder="Detail your specific code contributions, modules designed, and algorithmic components authored..."
            />

            <Textarea
              label="Key Challenges & How You Overcame Them"
              rows={3}
              value={challengesAndSolutions}
              onChange={(e) => setChallengesAndSolutions(e.target.value)}
              placeholder="e.g. Memory overhead during compaction was solved using copy-on-write snapshots; high GC pauses were addressed by introducing off-heap ring buffers..."
            />
          </div>

          {/* Actions Bar */}
          <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] flex flex-col sm:flex-row items-center justify-between gap-3">
            <Link to="/candidate/projects">
              <Button variant="ghost">
                Cancel
              </Button>
            </Link>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button
                variant="secondary"
                onClick={() => handleSaveOrSubmit('Draft')}
                className="flex-1 sm:flex-initial"
              >
                Save as Draft
              </Button>
              <Button
                variant="primary"
                onClick={() => handleSaveOrSubmit('Submitted')}
                className="flex-1 sm:flex-initial"
                iconRight={CheckCircle2}
              >
                Submit for Review
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
