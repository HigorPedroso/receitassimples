'use client';

import { useEffect, useRef } from 'react';
import EditorJS, { ToolConstructable } from '@editorjs/editorjs';
import Header from '@editorjs/header';
import List from '@editorjs/list';
import Image from '@editorjs/image';
import Quote from '@editorjs/quote';

interface EditorProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export default function Editor({ value, onChange, className }: EditorProps) {
  const editorRef = useRef<EditorJS | null>(null);

  useEffect(() => {
    const initEditor = async () => {
      if (!editorRef.current) {
        const EditorJS = (await import('@editorjs/editorjs')).default;
        const editor = new EditorJS({
          holder: 'editor',
          tools: {
            header: Header as unknown as ToolConstructable,
            list: {
              class: List as unknown as ToolConstructable,
            },
            image: {
              class: Image as unknown as ToolConstructable,
              config: {
                endpoints: {
                  byFile: '/api/upload/image',
                }
              }
            },
            quote: {
              class: Quote as unknown as ToolConstructable,
            }
          },
          data: value ? JSON.parse(value) : {},
          onChange: async () => {
            const content = await editor.save();
            onChange(JSON.stringify(content));
          },
        });

        await editor.isReady;
        editorRef.current = editor;
      }
    };

    initEditor();

    return () => {
      if (editorRef.current && typeof editorRef.current.destroy === 'function') {
        editorRef.current.destroy();
        editorRef.current = null;
      }
    };
  }, [value, onChange]);

  return (
      <div 
        id="editor" 
        className={`
          ${className}
          [&_.ce-block__content]:max-w-full
          [&_.ce-toolbar__content]:max-w-full
          [&_.ce-paragraph]:text-gray-800
          [&_.ce-block--selected]:bg-blue-50
          [&_.ce-toolbar__plus]:hover:bg-blue-100
          [&_.ce-toolbar__settings-btn]:hover:bg-blue-100
          [&_.cdx-button]:bg-blue-600
          [&_.cdx-button]:text-white
          [&_.cdx-button]:hover:bg-blue-700
          [&_.ce-toolbar__plus]:w-8
          [&_.ce-toolbar__plus]:h-8
          [&_.ce-toolbar__settings-btn]:w-8
          [&_.ce-toolbar__settings-btn]:h-8
          [&_.ce-toolbar__plus]:rounded-lg
          [&_.ce-toolbar__settings-btn]:rounded-lg
          [&_.ce-paragraph]:text-base
          [&_.ce-paragraph]:leading-relaxed
        `}
      />
    );
}