import React, { useState } from 'react';
import { Award, BookMarked, Trash2 } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { TOPICS } from '../../data/topics';
import type { TopicId } from '../../types';

const BADGE_LABELS: Record<string, string> = {
  'first-prediction': 'First Prediction',
  'output-oracle': 'Output Oracle (15+)',
  'bug-hunter': 'Bug Hunter',
  'debugger-pro': 'Debugger Pro (10+)',
  'lab-starter': 'Lab Starter',
  'lab-scholar': 'Lab Scholar (6+)',
  'exam-ready': 'Exam Ready',
  'consistent-learner': '3-Day Streak',
};

export const ProgressPage: React.FC = () => {
  const { progress, updateProfile, setCustomSyllabus, resetProgress } = useProgress();
  const [name, setName] = useState(progress.profile.name);
  const [email, setEmail] = useState(progress.profile.email || '');
  const [syllabusText, setSyllabusText] = useState('');
  const [courseName, setCourseName] = useState('CS101: Intro to Python');
  const [profileSaved, setProfileSaved] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(name, email);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  const handleMapSyllabus = () => {
    const lines = syllabusText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const lower = syllabusText.toLowerCase();
    const mapped = TOPICS.filter(
      (t) => lower.includes(t.shortTitle.toLowerCase()) || lower.includes(t.id.replace('-', ' '))
    ).map((t) => t.id as TopicId);

    setCustomSyllabus({
      courseName,
      topics: lines,
      mappedTopicIds: mapped,
    });
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Progress, Profile & Syllabus</h1>
        <p className="text-xs text-[var(--text-secondary)]">
          Manage your local profile, earned badges, and course syllabus mapping.
        </p>
      </div>

      {/* Profile */}
      <form
        onSubmit={handleSaveProfile}
        className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] space-y-3"
      >
        <h2 className="text-sm font-semibold">Student Profile (Local Persistence)</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-[var(--text-secondary)] mb-1">Display Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-[var(--text-secondary)] mb-1">Email (optional)</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Optional"
              className="w-full px-3 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-sm"
            />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="px-4 py-1.5 rounded-md bg-[var(--accent-primary)] text-white text-xs font-medium"
          >
            Save Profile
          </button>
          {profileSaved && <span className="text-xs text-[var(--success)]">Profile saved!</span>}
        </div>
      </form>

      {/* Badges */}
      <div className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] space-y-3">
        <h2 className="text-sm font-semibold flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-500" />
          <span>Earned Badges ({progress.badges.length})</span>
        </h2>
        {progress.badges.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)]">Complete exercises to earn badges.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {progress.badges.map((b) => (
              <span
                key={b}
                className="px-3 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-xs font-medium"
              >
                {BADGE_LABELS[b] || b}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Syllabus Mapper */}
      <div className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] space-y-3">
        <h2 className="text-sm font-semibold flex items-center gap-2">
          <BookMarked className="w-4 h-4 text-[var(--accent-primary)]" />
          <span>Syllabus-Based Learning Mapper</span>
        </h2>
        <p className="text-xs text-[var(--text-secondary)]">
          Paste your university course syllabus topics (one per line) to map them to LabPilot modules.
        </p>
        <input
          type="text"
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
          className="w-full px-3 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-xs"
        />
        <textarea
          value={syllabusText}
          onChange={(e) => setSyllabusText(e.target.value)}
          rows={3}
          placeholder="e.g. Variables, Loops, Functions, Lists, OOP"
          className="w-full p-2.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-xs"
        />
        <button
          onClick={handleMapSyllabus}
          className="px-4 py-1.5 rounded-md border border-[var(--border-strong)] text-xs font-medium hover:bg-[var(--bg-tertiary)]"
        >
          Map Syllabus Topics
        </button>

        {progress.customSyllabus && (
          <div className="pt-2 text-xs text-[var(--text-secondary)]">
            <strong>{progress.customSyllabus.courseName}:</strong>{' '}
            {progress.customSyllabus.mappedTopicIds.length} LabPilot modules matched.
          </div>
        )}
      </div>

      {/* Reset */}
      <div className="pt-2">
        <button
          onClick={resetProgress}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-red-500/30 text-[var(--error)] text-xs hover:bg-red-500/10"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Reset Local Progress</span>
        </button>
      </div>
    </div>
  );
};
