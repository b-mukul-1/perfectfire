"use client";

import React, { useRef, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import LinkExtension from "@tiptap/extension-link";
import ImageExtension from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link2,
  ImagePlus,
  Undo,
  Redo,
  Loader2,
} from "lucide-react";

interface TipTapEditorProps {
  valueHtml: string;
  onChange: (html: string, jsonString: string) => void;
  onUploadImage?: (file: File) => Promise<string>;
}

function ToolbarButton({
  label,
  onClick,
  active,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={`min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2 rounded-xs transition-colors disabled:opacity-40 ${
        active
          ? "bg-[#101C2C] text-white hover:bg-[#17283B]"
          : "text-[#202A35] hover:bg-[#E2E8F0]"
      }`}
    >
      {children}
    </button>
  );
}

export function TipTapEditor({
  valueHtml,
  onChange,
  onUploadImage,
}: TipTapEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [linkInputOpen, setLinkInputOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");

  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
      }),
      LinkExtension.configure({
        openOnClick: false,
        HTMLAttributes: { rel: "noopener noreferrer" },
      }),
      ImageExtension.configure({
        HTMLAttributes: { class: "rounded-sm max-w-full h-auto my-4" },
      }),
      Placeholder.configure({
        placeholder:
          "Write technical fire safety guidance, equipment comparisons, or standards explanations...",
      }),
    ],
    content: valueHtml || "<p></p>",
    onUpdate: ({ editor: ed }) => {
      onChange(ed.getHTML(), JSON.stringify(ed.getJSON()));
    },
    editorProps: {
      attributes: {
        id: "blog-rich-text-editor",
        role: "textbox",
        "aria-label": "Article content",
        "aria-multiline": "true",
        class:
          "article-prose min-h-[340px] px-4 sm:px-5 py-4 focus:outline-none max-w-none bg-white",
      },
    },
  });

  if (!editor) {
    return (
      <div className="border border-[#CBD5E1] bg-white min-h-[380px] p-5 text-sm text-[#526171]">
        Loading rich text editor...
      </div>
    );
  }

  function applyLink() {
    if (!editor) return;
    const trimmed = linkUrl.trim();
    if (!trimmed) {
      editor.chain().focus().unsetLink().run();
    } else {
      const href = /^https?:\/\/|^\//i.test(trimmed)
        ? trimmed
        : `https://${trimmed}`;
      editor.chain().focus().extendMarkRange("link").setLink({ href }).run();
    }
    setLinkUrl("");
    setLinkInputOpen(false);
  }

  async function handleImageFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !editor) return;
    if (onUploadImage) {
      setUploadingImage(true);
      setUploadError(null);
      try {
        const url = await onUploadImage(file);
        editor.chain().focus().setImage({ src: url, alt: file.name }).run();
      } catch (error) {
        setUploadError(
          error instanceof Error ? error.message : "The image could not be uploaded."
        );
      } finally {
        setUploadingImage(false);
        e.target.value = "";
      }
    }
  }

  const toolbarGroups = [
    {
      label: "Headings",
      actions: [
        {
          label: "Heading 2",
          icon: Heading2,
          active: editor.isActive("heading", { level: 2 }),
          onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
        },
        {
          label: "Heading 3",
          icon: Heading3,
          active: editor.isActive("heading", { level: 3 }),
          onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
        },
      ],
    },
    {
      label: "Text formatting",
      actions: [
        {
          label: "Bold",
          icon: Bold,
          active: editor.isActive("bold"),
          onClick: () => editor.chain().focus().toggleBold().run(),
        },
        {
          label: "Italic",
          icon: Italic,
          active: editor.isActive("italic"),
          onClick: () => editor.chain().focus().toggleItalic().run(),
        },
      ],
    },
    {
      label: "Lists and quotes",
      actions: [
        {
          label: "Bullet list",
          icon: List,
          active: editor.isActive("bulletList"),
          onClick: () => editor.chain().focus().toggleBulletList().run(),
        },
        {
          label: "Numbered list",
          icon: ListOrdered,
          active: editor.isActive("orderedList"),
          onClick: () => editor.chain().focus().toggleOrderedList().run(),
        },
        {
          label: "Blockquote",
          icon: Quote,
          active: editor.isActive("blockquote"),
          onClick: () => editor.chain().focus().toggleBlockquote().run(),
        },
      ],
    },
  ];

  return (
    <div className="border border-[#CBD5E1] rounded-xs bg-white overflow-hidden">
      <div
        role="toolbar"
        aria-label="Article formatting"
        className="flex flex-wrap items-center gap-1 px-2 py-2 bg-[#F2F5F7] border-b border-[#CBD5E1]"
      >
        {toolbarGroups.map((group) => (
          <div
            key={group.label}
            role="group"
            aria-label={group.label}
            className="flex items-center gap-1 pr-1 mr-1 border-r border-[#CBD5E1]"
          >
            {group.actions.map((action) => (
              <ToolbarButton
                key={action.label}
                label={action.label}
                active={action.active}
                onClick={action.onClick}
              >
                <action.icon className="w-4 h-4" aria-hidden="true" />
              </ToolbarButton>
            ))}
          </div>
        ))}

        <div role="group" aria-label="Links and images" className="flex items-center gap-1">
          <ToolbarButton
            label="Insert link"
            active={editor.isActive("link")}
            onClick={() => {
              setLinkUrl(editor.getAttributes("link").href || "");
              setLinkInputOpen((open) => !open);
            }}
          >
            <Link2 className="w-4 h-4" aria-hidden="true" />
          </ToolbarButton>
          <ToolbarButton
            label={uploadingImage ? "Uploading image" : "Insert image"}
            disabled={uploadingImage}
            onClick={() => fileInputRef.current?.click()}
          >
            {uploadingImage ? (
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            ) : (
              <ImagePlus className="w-4 h-4" aria-hidden="true" />
            )}
          </ToolbarButton>
          <input
            ref={fileInputRef}
            type="file"
            aria-label="Upload article image"
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={handleImageFile}
            className="hidden"
          />
        </div>

        <div
          role="group"
          aria-label="Edit history"
          className="flex items-center gap-1 pl-1 ml-1 border-l border-[#CBD5E1]"
        >
          <ToolbarButton
            label="Undo"
            disabled={!editor.can().undo()}
            onClick={() => editor.chain().focus().undo().run()}
          >
            <Undo className="w-4 h-4" aria-hidden="true" />
          </ToolbarButton>
          <ToolbarButton
            label="Redo"
            disabled={!editor.can().redo()}
            onClick={() => editor.chain().focus().redo().run()}
          >
            <Redo className="w-4 h-4" aria-hidden="true" />
          </ToolbarButton>
        </div>
      </div>

      {linkInputOpen && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            applyLink();
          }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 px-3 py-3 bg-[#F8FAFC] border-b border-[#CBD5E1]"
        >
          <label htmlFor="article-link-url" className="sr-only">
            Link URL
          </label>
          <input
            id="article-link-url"
            type="url"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://... or /products/co2-fire-extinguishers"
            className="min-h-[44px] flex-1 text-sm px-3 py-2 border border-[#CBD5E1] rounded-xs"
          />
          <button
            type="submit"
            className="min-h-[44px] px-4 py-2 text-xs font-semibold bg-[#101C2C] text-white rounded-xs"
          >
            Apply Link
          </button>
          <button
            type="button"
            onClick={() => setLinkInputOpen(false)}
            className="min-h-[44px] px-3 py-2 text-xs text-[#526171]"
          >
            Cancel
          </button>
        </form>
      )}

      {uploadError && (
        <p role="alert" className="px-4 py-3 text-sm text-[#991B1B] bg-red-50 border-b border-red-200">
          {uploadError}
        </p>
      )}

      <EditorContent editor={editor} />
    </div>
  );
}
