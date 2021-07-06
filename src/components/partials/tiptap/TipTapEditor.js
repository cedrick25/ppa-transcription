import { EditorContent } from '@tiptap/react'
import MenuBar from './MenuBar';

const TipTapEditor = ({ editor }) =>
    !editor
        ? null
        : <div>
            <MenuBar editor={editor} />
            <EditorContent editor={editor} />
        </div>

export default TipTapEditor;