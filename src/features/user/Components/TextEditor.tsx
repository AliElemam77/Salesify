
import { useEditor, EditorContent } from '@tiptap/react'
import { BubbleMenu } from '@tiptap/react/menus'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import { TextStyle } from '@tiptap/extension-text-style'
import { Color } from '@tiptap/extension-color'
import { useCallback, useEffect, useState } from 'react'
import {
    FaBold,
    FaItalic,
    FaUnderline,
    FaLink,
    FaPalette,
    FaUndo,
    FaRedo
} from 'react-icons/fa'



const TextEditor = ({ content, placeholder, onUpdate }: { content?: string, placeholder?: string, onUpdate?: (content: string) => void }) => {
    const [textColor, setTextColor] = useState('#000000')
    const [, forceUpdate] = useState(0)


    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                link: {
                    openOnClick: false,
                },
            }),
            TextStyle,
            Color,
            Placeholder.configure({
                placeholder,
            }),
        ],
        content,
        onUpdate: ({ editor }) => {
            onUpdate?.(editor.getHTML())
            forceUpdate(x => x + 1)
        },
        onSelectionUpdate: ({ editor }) => {
            const color = editor.getAttributes('textStyle').color
            if (!color) {
                setTextColor('#000000')
                return
            }
            if (color.startsWith('#')) {
                setTextColor(color)
            } else {
                const rgb = color.match(/\d+/g)
                if (rgb) {
                    const hex = "#" + ((1 << 24) + (parseInt(rgb[0]) << 16) + (parseInt(rgb[1]) << 8) + parseInt(rgb[2])).toString(16).slice(1)
                    setTextColor(hex)
                } else {
                    setTextColor('#000000')
                }
            }
            forceUpdate(x => x + 1)
        },
        onTransaction: ({ editor }) => {
            const color = editor.getAttributes('textStyle').color
            if (!color) {
                setTextColor('#000000')
            } else if (color.startsWith('#')) {
                setTextColor(color)
            }
            forceUpdate(x => x + 1)
        },
        editorProps: {
            attributes: {
                class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[150px] p-4 text-gray-800',
            },
        },
    })

    useEffect(() => {
        return () => {
            editor?.destroy()
        }
    }, [editor])

    const setLink = useCallback(() => {
        if (!editor) return

        const previousUrl = editor.getAttributes('link').href
        const url = window.prompt('URL', previousUrl)

        if (url === null) {
            return
        }

        if (url === '') {
            editor.chain().focus().extendMarkRange('link').unsetLink().run()
            return
        }

        editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
    }, [editor])

    if (!editor) {
        return null
    }

    return (
        <div className="w-full mx-auto border border-gray-200 rounded-xl shadow-sm bg-white overflow-hidden flex flex-col">
            {/* Toolbar */}
            <div className="flex items-center gap-1 p-2 border-b border-gray-100 bg-gray-50/50 text-gray-600">
                {/* Undo/Redo Group */}
                <div className="flex items-center gap-1 pr-2 border-r border-gray-200 mr-1">
                    <button
                        onClick={() => editor.chain().focus().undo().run()}
                        disabled={!editor.can().chain().focus().undo().run()}
                        className="p-1.5 hover:bg-gray-200/50 rounded-md disabled:opacity-30 transition-all active:scale-95"
                        title="Undo (Ctrl+Z)"
                    >
                        <FaUndo size={12} />
                    </button>
                    <button
                        onClick={() => editor.chain().focus().redo().run()}
                        disabled={!editor.can().chain().focus().redo().run()}
                        className="p-1.5 hover:bg-gray-200/50 rounded-md disabled:opacity-30 transition-all active:scale-95"
                        title="Redo (Ctrl+Y)"
                    >
                        <FaRedo size={12} />
                    </button>
                </div>
                <span className="text-xs font-medium text-gray-400 select-none ml-auto">
                    Text Editor
                </span>
            </div>

            {/* Bubble Menu - Exists only when text is selected */}
            {editor && (
                <BubbleMenu
                    editor={editor}
                    shouldShow={({ editor }) => {
                        return !!editor?.view?.dom && editor.isFocused
                    }}
                    className="flex items-center gap-1 p-1 bg-white shadow-lg border border-gray-200 rounded-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200"
                >
                    <button
                        onClick={() => editor.chain().focus().toggleBold().run()}
                        className={`p-1.5 rounded hover:bg-gray-100 transition-colors ${editor.isActive('bold') ? 'text-blue-600 bg-blue-50' : 'text-gray-600'}`}
                        title="Bold"
                    >
                        <FaBold size={13} />
                    </button>
                    <button
                        onClick={() => editor.chain().focus().toggleItalic().run()}
                        className={`p-1.5 rounded hover:bg-gray-100 transition-colors ${editor.isActive('italic') ? 'text-blue-600 bg-blue-50' : 'text-gray-600'}`}
                        title="Italic"
                    >
                        <FaItalic size={13} />
                    </button>
                    <button
                        onClick={() => editor.chain().focus().toggleUnderline().run()}
                        className={`p-1.5 rounded hover:bg-gray-100 transition-colors ${editor.isActive('underline') ? 'text-blue-600 bg-blue-50' : 'text-gray-600'}`}
                        title="Underline"
                    >
                        <FaUnderline size={13} />
                    </button>
                    <div className="w-px h-4 bg-gray-200 mx-0.5" />
                    <button
                        onClick={setLink}
                        className={`p-1.5 rounded hover:bg-gray-100 transition-colors ${editor.isActive('link') ? 'text-blue-600 bg-blue-50' : 'text-gray-600'}`}
                        title="Link"
                    >
                        <FaLink size={13} />
                    </button>
                    <div className="w-px h-4 bg-gray-200 mx-0.5" />
                    <label
                        className="p-1.5 rounded hover:bg-gray-100 transition-colors cursor-pointer flex items-center justify-center relative group"
                        title="Choose Color"
                    >
                        <input
                            type="color"
                            onInput={event => editor.chain().setColor(event.currentTarget.value).run()}
                            value={textColor}
                            className="sr-only"
                            data-testid="setColor"
                        />
                        <div
                            className="w-3 h-3 rounded-full border border-gray-200"
                            style={{ backgroundColor: textColor }}
                        />
                    </label>
                    <button
                        onClick={() => editor.chain().focus().unsetColor().run()}
                        className="p-1.5 rounded hover:bg-gray-100 transition-colors text-gray-500"
                        title="Reset Color"
                    >
                        <FaPalette size={13} />
                    </button>
                </BubbleMenu>
            )}

            <EditorContent editor={editor} className="flex-1 overflow-y-auto cursor-text" />
        </div>
    )
}

export default TextEditor