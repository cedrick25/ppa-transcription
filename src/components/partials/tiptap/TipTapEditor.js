import { EditorContent } from '@tiptap/react'
import MenuBar from './MenuBar';
import StarterKit from '@tiptap/starter-kit';

const editorConfig = {
    extensions: [
        StarterKit,
    ],
    editorProps: {
        attributes: {
            class: 'text-gray-800 bg-white relative w-full border-2 border-white placeholder-gray-400 rounded-md px-3 py-2 shadow focus:outline-none focus:border-light-blue-400 focus:shadow-none h-72 overflow-auto',
        },
    },
};

const TipTapEditor = ({ editor }) =>
    !editor
        ? null
        : <div>
            <MenuBar editor={editor} />
            <EditorContent editor={editor} />
        </div>

export { editorConfig };

export default TipTapEditor;