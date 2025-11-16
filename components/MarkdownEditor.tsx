'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import TextareaAutosize from 'react-textarea-autosize';

interface MarkdownEditorProps {
  title: string;
  content: string;
  onTitleChange: (title: string) => void;
  onContentChange: (content: string) => void;
}

export default function MarkdownEditor({ title, content, onTitleChange, onContentChange }: MarkdownEditorProps) {
  const [isPreview, setIsPreview] = useState(false);

  return (
    <div className="flex-1 flex flex-col h-screen bg-white">
      <div className="border-b border-gray-200 bg-white px-8 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setIsPreview(false)}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
                  !isPreview
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Edit
              </button>
              <button
                onClick={() => setIsPreview(true)}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
                  isPreview
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Preview
              </button>
            </div>
          </div>
          <div className="text-sm text-gray-500">
            {content.length} characters
          </div>
        </div>

        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Entry title..."
          className="w-full text-3xl font-bold text-gray-900 placeholder-gray-400 border-none outline-none focus:ring-0 p-0 bg-transparent"
        />
      </div>

      <div className="flex-1 overflow-y-auto">
        {isPreview ? (
          <div className="max-w-4xl mx-auto px-8 py-8">
            <article className="prose">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {content || '*No content yet. Switch to Edit mode to start writing.*'}
              </ReactMarkdown>
            </article>
          </div>
        ) : (
          <div className="h-full">
            <TextareaAutosize
              value={content}
              onChange={(e) => onContentChange(e.target.value)}
              placeholder="Start writing your thoughts..."
              className="w-full h-full min-h-full resize-none text-gray-900 placeholder-gray-400 border-none outline-none focus:ring-0 px-8 py-8 text-lg leading-relaxed bg-transparent"
              style={{ fontFamily: 'inherit' }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
