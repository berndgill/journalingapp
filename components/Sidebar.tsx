'use client';

import { JournalEntry } from '@/types/journal';
import { formatDistanceToNow } from 'date-fns';

interface SidebarProps {
  entries: JournalEntry[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
}

export default function Sidebar({ entries, selectedId, onSelect, onNew, onDelete }: SidebarProps) {
  return (
    <div className="w-80 border-r border-gray-200 bg-gray-50 flex flex-col h-screen">
      <div className="p-6 border-b border-gray-200 bg-white">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">My Journal</h1>
        <button
          onClick={onNew}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Entry
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {entries.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            <p className="text-sm">No entries yet.</p>
            <p className="text-sm mt-1">Create your first journal entry!</p>
          </div>
        ) : (
          <div className="py-2">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className={`group relative px-4 py-3 mx-2 mb-1 rounded-lg cursor-pointer transition-all duration-200 ${
                  selectedId === entry.id
                    ? 'bg-blue-100 border border-blue-200'
                    : 'hover:bg-white border border-transparent'
                }`}
                onClick={() => onSelect(entry.id)}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 truncate">
                      {entry.title || 'Untitled'}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1 truncate">
                      {entry.content.substring(0, 60) || 'No content'}
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                      {formatDistanceToNow(new Date(entry.updatedAt), { addSuffix: true })}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm('Are you sure you want to delete this entry?')) {
                        onDelete(entry.id);
                      }
                    }}
                    className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-600 transition-all duration-200 p-1"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
