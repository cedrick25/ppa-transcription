import classnames from 'classnames';

const MenuBar = ({ editor }) =>
    !editor
        ? null
        : (
            <div className="flex flex-wrap mb-3">
                <button
                    type="button"
                    aria-label="bold"
                    title="bold"
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    className={classnames(
                        'bg-white text-gray-500 rounded-md shadow px-2 py-1 mr-2 mt-1 border-2 border-white text-xs hover:shadow-sm hover:text-black hover:bg-light-blue-200 hover:border-sky-500',
                        {
                            'bg-sky-100 border-sky-400 shadow-none text-gray-700': editor.isActive('bold'),
                        }
                    )}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path fill="none" d="M0 0h24v24H0z"/><path d="M8 11h4.5a2.5 2.5 0 1 0 0-5H8v5zm10 4.5a4.5 4.5 0 0 1-4.5 4.5H6V4h6.5a4.5 4.5 0 0 1 3.256 7.606A4.498 4.498 0 0 1 18 15.5zM8 13v5h5.5a2.5 2.5 0 1 0 0-5H8z"/></svg>
                </button>
                <button
                    type="button"
                    aria-label="italic"
                    title="italic"
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    className={classnames(
                        'bg-white text-gray-500 rounded-md shadow px-2 py-1 mr-2 mt-1 border-2 border-white text-xs hover:shadow-sm hover:text-black hover:bg-light-blue-200 hover:border-sky-500',
                        {
                            'bg-sky-100 border-sky-400 shadow-none text-gray-700': editor.isActive('italic'),
                        }
                    )}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path fill="none" d="M0 0h24v24H0z"/><path d="M15 20H7v-2h2.927l2.116-12H9V4h8v2h-2.927l-2.116 12H15z"/></svg>
                </button>
                <button
                    type="button"
                    aria-label="strikethrough"
                    title="strikethrough"
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                    className={classnames(
                        'bg-white text-gray-500 rounded-md shadow px-2 py-1 mr-2 mt-1 border-2 border-white text-xs hover:shadow-sm hover:text-black hover:bg-light-blue-200 hover:border-sky-500',
                        {
                            'bg-sky-100 border-sky-400 shadow-none text-gray-700': editor.isActive('strike'),
                        }
                    )}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path fill="none" d="M0 0h24v24H0z"/><path d="M17.154 14c.23.516.346 1.09.346 1.72 0 1.342-.524 2.392-1.571 3.147C14.88 19.622 13.433 20 11.586 20c-1.64 0-3.263-.381-4.87-1.144V16.6c1.52.877 3.075 1.316 4.666 1.316 2.551 0 3.83-.732 3.839-2.197a2.21 2.21 0 0 0-.648-1.603l-.12-.117H3v-2h18v2h-3.846zm-4.078-3H7.629a4.086 4.086 0 0 1-.481-.522C6.716 9.92 6.5 9.246 6.5 8.452c0-1.236.466-2.287 1.397-3.153C8.83 4.433 10.271 4 12.222 4c1.471 0 2.879.328 4.222.984v2.152c-1.2-.687-2.515-1.03-3.946-1.03-2.48 0-3.719.782-3.719 2.346 0 .42.218.786.654 1.099.436.313.974.562 1.613.75.62.18 1.297.414 2.03.699z"/></svg>
                </button>
                <button
                    type="button" 
                    aria-label="clear formatting"
                    title="clear formatting"
                    onClick={() => editor.chain().focus().unsetAllMarks().run()}
                    className="bg-white text-gray-500 rounded-md shadow px-2 py-1 mr-2 mt-1 border-2 border-white text-xs hover:shadow-sm hover:text-black hover:bg-light-blue-200 hover:border-sky-500"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path fill="none" d="M0 0h24v24H0z"/><path d="M12.651 14.065L11.605 20H9.574l1.35-7.661-7.41-7.41L4.93 3.515 20.485 19.07l-1.414 1.414-6.42-6.42zm-.878-6.535l.27-1.53h-1.8l-2-2H20v2h-5.927L13.5 9.257 11.773 7.53z"/></svg>
                </button>
                {/* <button
                    type="button"
                    aria-label="bullet list"
                    title="bullet list"
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    className={classnames(
                        'bg-white text-gray-500 rounded-md shadow px-2 py-1 mr-2 mt-1 border-2 border-white text-xs hover:shadow-sm hover:text-black hover:bg-light-blue-200 hover:border-sky-500',
                        {
                            'bg-sky-100 border-sky-400 shadow-none text-gray-700': editor.isActive('bulletList'),
                        }
                    )}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path fill="none" d="M0 0h24v24H0z"/><path d="M8 4h13v2H8V4zM4.5 6.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm0 7a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm0 6.9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM8 11h13v2H8v-2zm0 7h13v2H8v-2z"/></svg>
                </button>
                <button
                    type="button"
                    aria-label="ordered list"
                    title="ordered list"
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    className={classnames(
                        'bg-white text-gray-500 rounded-md shadow px-2 py-1 mr-2 mt-1 border-2 border-white text-xs hover:shadow-sm hover:text-black hover:bg-light-blue-200 hover:border-sky-500',
                        {
                            'bg-sky-100 border-sky-400 shadow-none text-gray-700': editor.isActive('orderedList'),
                        }
                    )}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path fill="none" d="M0 0h24v24H0z"/><path d="M8 4h13v2H8V4zM5 3v3h1v1H3V6h1V4H3V3h2zM3 14v-2.5h2V11H3v-1h3v2.5H4v.5h2v1H3zm2 5.5H3v-1h2V18H3v-1h3v4H3v-1h2v-.5zM8 11h13v2H8v-2zm0 7h13v2H8v-2z"/></svg>
                </button> */}
                <button
                    type="button"
                    aria-label="blockquote"
                    title="blockquote"
                    onClick={() => editor.chain().focus().toggleBlockquote().run()}
                    className={classnames(
                        'bg-white text-gray-500 rounded-md shadow px-2 py-1 mr-2 mt-1 border-2 border-white text-xs hover:shadow-sm hover:text-black hover:bg-light-blue-200 hover:border-sky-500',
                        {
                            'bg-sky-100 border-sky-400 shadow-none text-gray-700': editor.isActive('blockquote'),
                        }
                    )}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path fill="none" d="M0 0h24v24H0z"/><path d="M19.417 6.679C20.447 7.773 21 9 21 10.989c0 3.5-2.457 6.637-6.03 8.188l-.893-1.378c3.335-1.804 3.987-4.145 4.247-5.621-.537.278-1.24.375-1.929.311-1.804-.167-3.226-1.648-3.226-3.489a3.5 3.5 0 0 1 3.5-3.5c1.073 0 2.099.49 2.748 1.179zm-10 0C10.447 7.773 11 9 11 10.989c0 3.5-2.457 6.637-6.03 8.188l-.893-1.378c3.335-1.804 3.987-4.145 4.247-5.621-.537.278-1.24.375-1.929.311C4.591 12.322 3.17 10.841 3.17 9a3.5 3.5 0 0 1 3.5-3.5c1.073 0 2.099.49 2.748 1.179z"/></svg>
                </button>
                <button
                    type="button" 
                    aria-label="horizontal rule"
                    title="horizontal rule"
                    onClick={() => editor.chain().focus().setHorizontalRule().run()}
                    className="bg-white text-gray-500 rounded-md shadow px-2 py-1 mr-2 mt-1 border-2 border-white text-xs hover:shadow-sm hover:text-black hover:bg-light-blue-200 hover:border-sky-500"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path fill="none" d="M0 0h24v24H0z"/><path d="M2 11h2v2H2v-2zm4 0h12v2H6v-2zm14 0h2v2h-2v-2z"/></svg>
                </button>
                <button
                    type="button" 
                    aria-label="line break"
                    title="line break"
                    onClick={() => editor.chain().focus().setHardBreak().run()}
                    className="bg-white text-gray-500 rounded-md shadow px-2 py-1 mr-2 mt-1 border-2 border-white text-xs hover:shadow-sm hover:text-black hover:bg-light-blue-200 hover:border-sky-500"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path fill="none" d="M0 0h24v24H0z"/><path d="M15 18h1.5a2.5 2.5 0 1 0 0-5H3v-2h13.5a4.5 4.5 0 1 1 0 9H15v2l-4-3 4-3v2zM3 4h18v2H3V4zm6 14v2H3v-2h6z"/></svg>
                </button>
                <button
                    type="button" 
                    aria-label="undo"
                    title="undo"
                    onClick={() => editor.chain().focus().undo().run()}
                    className="bg-white text-gray-500 rounded-md shadow px-2 py-1 mr-2 mt-1 border-2 border-white text-xs hover:shadow-sm hover:text-black hover:bg-light-blue-200 hover:border-sky-500"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path fill="none" d="M0 0h24v24H0z"/><path d="M5.828 7l2.536 2.536L6.95 10.95 2 6l4.95-4.95 1.414 1.414L5.828 5H13a8 8 0 1 1 0 16H4v-2h9a6 6 0 1 0 0-12H5.828z"/></svg>
                </button>
                <button
                    type="button" 
                    aria-label="redo"
                    title="redo"
                    onClick={() => editor.chain().focus().redo().run()}
                    className="bg-white text-gray-500 rounded-md shadow px-2 py-1 mr-2 mt-1 border-2 border-white text-xs hover:shadow-sm hover:text-black hover:bg-light-blue-200 hover:border-sky-500"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path fill="none" d="M0 0h24v24H0z"/><path d="M18.172 7H11a6 6 0 1 0 0 12h9v2h-9a8 8 0 1 1 0-16h7.172l-2.536-2.536L17.05 1.05 22 6l-4.95 4.95-1.414-1.414L18.172 7z"/></svg>
                </button>
            </div>
        )

export default MenuBar;