import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotifications } from '../../context/NotificationContext';
import { AppShell } from '../../components/layout/AppShell';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { EmptyState } from '../../components/common/Breadcrumbs';
import { Bell, CheckCheck, ExternalLink, Filter } from 'lucide-react';

export function NotificationsPage() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const navigate = useNavigate();

  const [filter, setFilter] = useState('all'); // 'all' | 'unread' | 'read'
  const [category, setCategory] = useState('All');

  const filtered = notifications.filter(n => {
    const matchFilter = filter === 'all' ? true : filter === 'unread' ? !n.read : n.read;
    const matchCategory = category === 'All' ? true : n.category === category;
    return matchFilter && matchCategory;
  });

  const categories = ['All', 'Assessment', 'Review', 'Project', 'Talent', 'Assignment', 'System'];

  return (
    <AppShell pageTitle="Notifications">
      <div className="max-w-4xl mx-auto space-y-6 text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#F3F5F9] flex items-center gap-2">
              <Bell className="w-6 h-6 text-[#6487FF]" />
              Notifications Center
            </h1>
            <p className="text-xs text-[#778397] mt-0.5">
              Live updates regarding submissions, rubric reviews, and technical assessments.
            </p>
          </div>

          {unreadCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              icon={CheckCheck}
              onClick={markAllAsRead}
            >
              Mark All as Read ({unreadCount})
            </Button>
          )}
        </div>

        {/* Filter Controls */}
        <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            {[
              { id: 'all', label: 'All' },
              { id: 'unread', label: `Unread (${unreadCount})` },
              { id: 'read', label: 'Read' }
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  filter === f.id
                    ? 'bg-[#6487FF] text-white shadow-xs'
                    : 'text-[#A3ADBD] hover:bg-[#171C26] hover:text-[#F3F5F9]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] text-[#778397]">Category:</span>
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-2 py-0.5 rounded text-[11px] font-mono transition-all ${
                  category === c
                    ? 'bg-[#171C26] text-[#6487FF] border border-[#6487FF]/30 font-bold'
                    : 'text-[#778397] hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Notification Items */}
        {filtered.length > 0 ? (
          <div className="space-y-3">
            {filtered.map(notif => (
              <div
                key={notif.id}
                onClick={() => {
                  markAsRead(notif.id);
                  if (notif.link) navigate(notif.link);
                }}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-4 ${
                  !notif.read
                    ? 'bg-[#171C26] border-l-4 border-l-[#6487FF] border-[#343D4D] shadow-xs'
                    : 'bg-[#11151D] border-[#252C39] opacity-80 hover:opacity-100 hover:border-[#343D4D]'
                }`}
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <Badge variant={notif.category === 'Assessment' ? 'blue' : notif.category === 'Review' ? 'violet' : 'default'} size="xs">
                      {notif.category}
                    </Badge>
                    <h3 className="font-semibold text-xs text-[#F3F5F9]">{notif.title}</h3>
                    {!notif.read && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6487FF] shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-[#A3ADBD] leading-relaxed">
                    {notif.message}
                  </p>
                  <span className="text-[10px] text-[#778397] font-mono block pt-1">
                    {notif.timestamp}
                  </span>
                </div>

                {notif.link && (
                  <ExternalLink className="w-4 h-4 text-[#778397] shrink-0 mt-1" />
                )}
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Bell}
            title="No notifications"
            description="You are completely caught up on all platform updates."
          />
        )}
      </div>
    </AppShell>
  );
}
