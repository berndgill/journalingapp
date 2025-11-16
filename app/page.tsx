'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import MarkdownEditor from '@/components/MarkdownEditor';
import { JournalEntry } from '@/types/journal';
import { getEntries, saveEntry, deleteEntry } from '@/lib/storage';

export default function Home() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [currentEntry, setCurrentEntry] = useState<JournalEntry | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const loadedEntries = getEntries();
    setEntries(loadedEntries);
    if (loadedEntries.length > 0) {
      setSelectedId(loadedEntries[0].id);
      setCurrentEntry(loadedEntries[0]);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;

    if (currentEntry) {
      const saveTimeout = setTimeout(() => {
        saveEntry(currentEntry);
        setEntries(getEntries());
      }, 500);

      return () => clearTimeout(saveTimeout);
    }
  }, [currentEntry, mounted]);

  const createNewEntry = () => {
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      title: '',
      content: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    saveEntry(newEntry);
    const updatedEntries = getEntries();
    setEntries(updatedEntries);
    setSelectedId(newEntry.id);
    setCurrentEntry(newEntry);
  };

  const handleSelectEntry = (id: string) => {
    const entry = entries.find(e => e.id === id);
    if (entry) {
      setSelectedId(id);
      setCurrentEntry(entry);
    }
  };

  const handleDeleteEntry = (id: string) => {
    deleteEntry(id);
    const updatedEntries = getEntries();
    setEntries(updatedEntries);

    if (selectedId === id) {
      if (updatedEntries.length > 0) {
        setSelectedId(updatedEntries[0].id);
        setCurrentEntry(updatedEntries[0]);
      } else {
        setSelectedId(null);
        setCurrentEntry(null);
      }
    }
  };

  const handleTitleChange = (title: string) => {
    if (currentEntry) {
      setCurrentEntry({
        ...currentEntry,
        title,
        updatedAt: new Date().toISOString(),
      });
    }
  };

  const handleContentChange = (content: string) => {
    if (currentEntry) {
      setCurrentEntry({
        ...currentEntry,
        content,
        updatedAt: new Date().toISOString(),
      });
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        entries={entries}
        selectedId={selectedId}
        onSelect={handleSelectEntry}
        onNew={createNewEntry}
        onDelete={handleDeleteEntry}
      />
      {currentEntry ? (
        <MarkdownEditor
          title={currentEntry.title}
          content={currentEntry.content}
          onTitleChange={handleTitleChange}
          onContentChange={handleContentChange}
        />
      ) : (
        <div className="flex-1 flex items-center justify-center bg-white">
          <div className="text-center">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900">No entry selected</h3>
            <p className="mt-2 text-sm text-gray-500">
              Create a new entry to get started with journaling
            </p>
            <button
              onClick={createNewEntry}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-6 rounded-lg transition-colors duration-200"
            >
              Create Entry
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
