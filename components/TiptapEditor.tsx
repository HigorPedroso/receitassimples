'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Heading from '@tiptap/extension-heading';
import Link from '@tiptap/extension-link';
import BulletList from '@tiptap/extension-bullet-list';
import OrderedList from '@tiptap/extension-ordered-list';
import ListItem from '@tiptap/extension-list-item';
import Bold from '@tiptap/extension-bold';
import Italic from '@tiptap/extension-italic';
import Underline from '@tiptap/extension-underline';
import { useCallback } from 'react';

interface TiptapEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
}

export default function TiptapEditor({ content, onChange, placeholder }: TiptapEditorProps) {
  const editor = useEditor({
    immediatelyRender: false, // Fix SSR hydration mismatch
    extensions: [
      StarterKit.configure({
        heading: false, // Disable default heading to use custom one
        bulletList: false, // Disable default to use custom
        orderedList: false, // Disable default to use custom
        listItem: false, // Disable default to use custom
      }),
      Heading.configure({
        levels: [2, 3, 4, 5],
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-600 underline hover:text-blue-800',
        },
      }),
      Bold,
      Italic,
      Underline,
      BulletList.configure({
        HTMLAttributes: {
          class: 'tiptap-ul',
        },
      }),
      OrderedList.configure({
        HTMLAttributes: {
          class: 'tiptap-ol',
        },
      }),
      ListItem,
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[200px] p-4',
      },
    },
  });

  const setLink = useCallback(() => {
    if (!editor) return;
    
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('URL', previousUrl);

    // cancelled
    if (url === null) {
      return;
    }

    // empty
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }

    // update link
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor]);

  if (!editor) {
    return null;
  }

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden">
      <style dangerouslySetInnerHTML={{
        __html: `
          .ProseMirror ul {
            list-style-type: disc !important;
            list-style-position: outside !important;
            margin-left: 1.5rem !important;
            padding-left: 0 !important;
            margin-top: 0.5rem !important;
            margin-bottom: 0.5rem !important;
          }
          
          .ProseMirror ol {
            list-style-type: decimal !important;
            list-style-position: outside !important;
            margin-left: 1.5rem !important;
            padding-left: 0 !important;
            margin-top: 0.5rem !important;
            margin-bottom: 0.5rem !important;
          }
          
          .ProseMirror li {
            margin: 0.25rem 0 !important;
            padding-left: 0.25rem !important;
            display: list-item !important;
          }
          
          .ProseMirror li p {
            margin: 0 !important;
            display: inline !important;
          }
          
          .ProseMirror p {
            margin: 0.5rem 0 !important;
          }
          
          .ProseMirror h2, .ProseMirror h3, .ProseMirror h4, .ProseMirror h5 {
            margin-top: 1rem !important;
            margin-bottom: 0.5rem !important;
            font-weight: bold !important;
          }
          
          .ProseMirror h2 {
            font-size: 1.5rem !important;
          }
          
          .ProseMirror h3 {
            font-size: 1.25rem !important;
          }
          
          .ProseMirror h4 {
            font-size: 1.125rem !important;
          }
          
          .ProseMirror h5 {
            font-size: 1rem !important;
          }
        `
      }} />
      {/* Toolbar */}
      <div className="border-b border-gray-200 bg-gray-50 p-2 flex flex-wrap gap-1">
        {/* Headings */}
        <select
          onChange={(e) => {
            const level = parseInt(e.target.value);
            if (level === 0) {
              editor.chain().focus().setParagraph().run();
            } else {
              editor.chain().focus().toggleHeading({ level: level as 2 | 3 | 4 | 5 }).run();
            }
            e.target.value = '0'; // Reset select
          }}
          className="text-xs border border-gray-300 rounded px-2 py-1 bg-white"
          defaultValue="0"
        >
          <option value="0">Parágrafo</option>
          <option value="2">Heading 2</option>
          <option value="3">Heading 3</option>
          <option value="4">Heading 4</option>
          <option value="5">Heading 5</option>
        </select>

        <div className="w-px bg-gray-300 mx-1"></div>

        {/* Text formatting */}
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`px-2 py-1 text-xs font-bold rounded ${
            editor.isActive('bold') ? 'bg-blue-200 text-blue-800' : 'bg-white hover:bg-gray-100'
          } border border-gray-300`}
        >
          B
        </button>

        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`px-2 py-1 text-xs italic rounded ${
            editor.isActive('italic') ? 'bg-blue-200 text-blue-800' : 'bg-white hover:bg-gray-100'
          } border border-gray-300`}
        >
          I
        </button>

        <button
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={`px-2 py-1 text-xs underline rounded ${
            editor.isActive('underline') ? 'bg-blue-200 text-blue-800' : 'bg-white hover:bg-gray-100'
          } border border-gray-300`}
        >
          U
        </button>

        <div className="w-px bg-gray-300 mx-1"></div>

        {/* Lists */}
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`px-2 py-1 text-xs rounded ${
            editor.isActive('bulletList') ? 'bg-blue-200 text-blue-800' : 'bg-white hover:bg-gray-100'
          } border border-gray-300`}
          title="Lista com marcadores"
        >
          •
        </button>

        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`px-2 py-1 text-xs rounded ${
            editor.isActive('orderedList') ? 'bg-blue-200 text-blue-800' : 'bg-white hover:bg-gray-100'
          } border border-gray-300`}
          title="Lista numerada"
        >
          1.
        </button>

        <div className="w-px bg-gray-300 mx-1"></div>

        {/* Link */}
        <button
          onClick={setLink}
          className={`px-2 py-1 text-xs rounded ${
            editor.isActive('link') ? 'bg-blue-200 text-blue-800' : 'bg-white hover:bg-gray-100'
          } border border-gray-300`}
          title="Adicionar/Editar link"
        >
          🔗
        </button>

        {/* Remove Link */}
        {editor.isActive('link') && (
          <button
            onClick={() => editor.chain().focus().unsetLink().run()}
            className="px-2 py-1 text-xs rounded bg-red-100 hover:bg-red-200 text-red-800 border border-red-300"
            title="Remover link"
          >
            🚫
          </button>
        )}
      </div>

      {/* Editor Content */}
      <div className="min-h-[200px]">
        <EditorContent 
          editor={editor} 
          className="focus:outline-none p-4"
          placeholder={placeholder}
        />
      </div>
    </div>
  );
}
