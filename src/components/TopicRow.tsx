import React from 'react';
import { CheckCircle2, Circle, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { Topic } from '../types';

interface TopicRowProps {
  topic: Topic;
  onStatusChange: (topicId: string, status: 'NOT_STARTED' | 'STUDIED' | 'CONFIDENT') => void;
}

export const TopicRow: React.FC<TopicRowProps> = ({ topic, onStatusChange }) => {
  const [expanded, setExpanded] = React.useState(false);
  const status = topic.status || 'NOT_STARTED';

  return (
    <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700/80 transition space-y-2">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <button
            onClick={() => onStatusChange(topic.id, status === 'CONFIDENT' ? 'NOT_STARTED' : (status === 'STUDIED' ? 'CONFIDENT' : 'STUDIED'))}
            className="mt-0.5 text-slate-400 hover:text-brand-400 transition"
          >
            {status === 'CONFIDENT' ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-400 fill-emerald-500/20" />
            ) : status === 'STUDIED' ? (
              <CheckCircle2 className="h-5 w-5 text-brand-400 fill-brand-500/20" />
            ) : (
              <Circle className="h-5 w-5 text-slate-600" />
            )}
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm text-slate-100">{topic.name}</span>
              {topic.subtopics && topic.subtopics.length > 0 && (
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-0.5"
                >
                  {expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                  <span>{topic.subtopics.length} subtopics</span>
                </button>
              )}
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3 text-slate-500" />
                <span>{topic.estimated_hours} hours est.</span>
              </span>
            </div>
          </div>
        </div>

        {/* 3 Status Pill Buttons */}
        <div className="flex items-center gap-1 self-end sm:self-auto bg-slate-950/80 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => onStatusChange(topic.id, 'NOT_STARTED')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition ${
              status === 'NOT_STARTED'
                ? 'bg-slate-800 text-slate-200 shadow-sm'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            Not Started
          </button>
          <button
            onClick={() => onStatusChange(topic.id, 'STUDIED')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition ${
              status === 'STUDIED'
                ? 'bg-brand-500/20 text-brand-300 border border-brand-500/40 shadow-sm'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            ✓ Studied
          </button>
          <button
            onClick={() => onStatusChange(topic.id, 'CONFIDENT')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition ${
              status === 'CONFIDENT'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            ★ Confident
          </button>
        </div>
      </div>

      {/* Subtopics dropdown */}
      {expanded && topic.subtopics && (
        <div className="mt-2.5 pt-2.5 border-t border-slate-800/60 pl-8 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {topic.subtopics.map((st, i) => (
            <div key={i} className="text-xs text-slate-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span>
              <span>{st}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
