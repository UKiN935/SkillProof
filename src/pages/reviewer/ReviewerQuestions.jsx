import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { AppShell } from '../../components/layout/AppShell';
import { Button } from '../../components/common/Button';
import { Badge, StatusBadge } from '../../components/common/Badge';
import { EmptyState } from '../../components/common/Breadcrumbs';
import { HelpCircle, ExternalLink, Search, CheckCircle2, AlertCircle } from 'lucide-react';

export function ReviewerQuestions() {
  const { assessments } = useAppData();
  const [search, setSearch] = useState('');

  const allQuestions = assessments.flatMap(asm =>
    asm.questions.map(q => ({
      ...q,
      projectTitle: asm.projectTitle,
      projectId: asm.projectId,
      candidateName: asm.candidateName,
      assessmentId: asm.id
    }))
  );

  const filtered = allQuestions.filter(q =>
    q.question.toLowerCase().includes(search.toLowerCase()) ||
    q.projectTitle.toLowerCase().includes(search.toLowerCase()) ||
    q.candidateName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell pageTitle="Technical Questions">
      <div className="space-y-6 text-left">
        <div>
          <h1 className="text-2xl font-bold text-[#F3F5F9]">Technical Question Bank</h1>
          <p className="text-xs text-[#778397] mt-0.5">
            Audit and track technical defense questions challenged across candidate submissions.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39]">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions by keyword, candidate, or project..."
            className="w-full bg-[#171C26] border border-[#252C39] rounded-lg px-3 py-1.5 text-xs text-[#F3F5F9] placeholder-[#778397] outline-none"
          />
        </div>

        {filtered.length > 0 ? (
          <div className="space-y-4">
            {filtered.map(q => (
              <div
                key={q.id}
                className="p-5 rounded-xl bg-[#11151D] border border-[#252C39] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="cyan" size="xs">{q.type}</Badge>
                    <span className="text-xs text-[#778397]">
                      Project: <strong className="text-[#F3F5F9]">{q.projectTitle}</strong>
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[#778397]">Candidate: {q.candidateName}</span>
                </div>

                <h3 className="text-sm font-semibold text-[#F3F5F9]">
                  {q.question}
                </h3>

                {q.candidateAnswer ? (
                  <div className="p-3 rounded-lg bg-[#0D1017] border border-[#252C39] text-xs text-[#A3ADBD] leading-relaxed">
                    <span className="text-[#55C99A] font-semibold block mb-1">Candidate Answer:</span>
                    {q.candidateAnswer}
                  </div>
                ) : (
                  <div className="text-xs text-[#E7B96A] flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Candidate has not submitted an answer yet.</span>
                  </div>
                )}

                <div className="pt-2 border-t border-[#252C39] flex justify-end">
                  <Link to={`/reviewer/reviews/${q.projectId}`}>
                    <Button size="xs" variant="ghost" iconRight={ExternalLink}>
                      Open in Review Workspace
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={HelpCircle}
            title="No questions match search"
            description="Try modifying your keyword query."
          />
        )}
      </div>
    </AppShell>
  );
}
