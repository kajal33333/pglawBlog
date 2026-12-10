


"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import axiosInstance from "@/utils/axiosInstance";
import { Baseurl } from "@/utils/constants";
import ButtonLoader from "../ButtonLoader";
import { IoMdArrowRoundBack } from "react-icons/io";
import {
  ImagePlus,
  Link as LinkIcon,
  Unlink,
  Bold,
  Italic,
  Underline as UnderlineIcon,
  List,
  ListOrdered,
  Quote,
  Pilcrow,
  Heading1,
  Heading2,
  Heading3,
  Undo2,
  Redo2,
} from "lucide-react";
import { toast } from "react-toastify";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import LinkExtension from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";

interface SeasonFormData {
  title: string;
  slug: string;
  excerpt: string;
  status: string;
  categoryId: string;
  authorId: string;
  featuredImage: string;
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  publishedAt: string;
}

const Add_Post = ({ type = "Add" }) => {
  const instance = axiosInstance();
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const [formData, setFormData] = useState<SeasonFormData>({
    title: "",
    slug: "",
    excerpt: "",
    status: "draft",
    categoryId: "",
    authorId: "",
    featuredImage: "",
    seoTitle: "",
    seoDescription: "",
    canonicalUrl: "",
    publishedAt: "",
  });

  const [categories, setCategories] = useState<any[]>([]);
  const [authors, setAuthors] = useState<any[]>([]);
  const [errors, setErrors] = useState<Partial<SeasonFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Featured image
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");

  // Article image upload
  const contentImageInputRef = useRef<HTMLInputElement>(null);
  const [isUploadingContentImage, setIsUploadingContentImage] =
    useState(false);

  // --------------------------------------------------
  // TIPTAP EDITOR
  // --------------------------------------------------

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),

      Underline,

      LinkExtension.configure({
        openOnClick: false,
        autolink: true,
        linkOnPaste: true,
        HTMLAttributes: {
          target: "_blank",
          rel: "noopener noreferrer",
        },
      }),

      Image.configure({
        inline: false,
        allowBase64: false,
        HTMLAttributes: {
          class: "article-content-image",
        },
      }),
    ],

    content: "<p>Start writing your safari story...</p>",
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "tiptap-content outline-none min-h-[250px]",
      },
    },
  });

  // --------------------------------------------------
  // IMAGE URL HELPER
  // --------------------------------------------------

  const getImageUrl = (image: string) => {
    if (!image) return "";

    if (/^https?:\/\//i.test(image)) {
      return image;
    }

    const cleanImage = image.replace(/^\/+/, "");
    const serverBase = Baseurl
      .replace(/\/api\/v1\/?$/, "")
      .replace(/\/+$/, "");

    if (
      cleanImage.startsWith("uploads/") ||
      cleanImage.startsWith("images/")
    ) {
      return `${serverBase}/${cleanImage}`;
    }

    return `${serverBase}/uploads/${cleanImage}`;
  };

  // --------------------------------------------------
  // FETCH CATEGORIES
  // --------------------------------------------------

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await instance.get(
          "/categories?page=1&limit=50"
        );

        if (
          response?.data?.success &&
          Array.isArray(response.data.data)
        ) {
          setCategories(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  // --------------------------------------------------
  // FETCH AUTHORS
  // --------------------------------------------------

  useEffect(() => {
    const fetchAuthors = async () => {
      try {
        const response = await instance.get(
          "/authors?page=1&limit=100"
        );

        if (
          response?.data?.success &&
          Array.isArray(response.data.data)
        ) {
          setAuthors(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching authors:", error);
      }
    };

    fetchAuthors();
  }, []);

  // --------------------------------------------------
  // FORM INPUT CHANGE
  // --------------------------------------------------

  const handleInputChange = (e) => {
    const { name, value } = e.target;
  
    let updatedValue = value;
  
    // Auto-slug hata diya, ab title se slug nahi banega
  
    if (name === "slug") {
      updatedValue = value
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, "");
    }
  
    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));
  };

  // --------------------------------------------------
  // FEATURED IMAGE SELECTION
  // --------------------------------------------------

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size should be less than 5MB.");
      e.target.value = "";
      return;
    }

    setSelectedImage(file);

    setImagePreview((previous) => {
      if (previous.startsWith("blob:")) {
        URL.revokeObjectURL(previous);
      }

      return URL.createObjectURL(file);
    });
  };

  // --------------------------------------------------
  // REMOVE FEATURED IMAGE
  // --------------------------------------------------

  const handleRemoveImage = () => {
    setSelectedImage(null);

    setImagePreview((previous) => {
      if (previous.startsWith("blob:")) {
        URL.revokeObjectURL(previous);
      }

      return "";
    });

    setFormData((prev) => ({
      ...prev,
      featuredImage: "",
    }));
  };

  // --------------------------------------------------
  // INSERT / EDIT LINK
  // --------------------------------------------------

  const handleSetLink = () => {
    if (!editor) return;

    const previousUrl =
      editor.getAttributes("link").href || "";

    const url = window.prompt(
      "Enter internal or external URL:",
      previousUrl
    );

    if (url === null) return;

    const trimmedUrl = url.trim();

    if (!trimmedUrl) {
      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .unsetLink()
        .run();

      return;
    }

    const isRelativeUrl =
      trimmedUrl.startsWith("/") &&
      !trimmedUrl.startsWith("//");

    let isValidExternalUrl = false;

    try {
      const parsedUrl = new URL(trimmedUrl);

      isValidExternalUrl =
        parsedUrl.protocol === "http:" ||
        parsedUrl.protocol === "https:";
    } catch {
      isValidExternalUrl = false;
    }

    if (!isRelativeUrl && !isValidExternalUrl) {
      toast.error(
        "Enter a valid internal path or HTTP/HTTPS URL."
      );

      return;
    }

    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: trimmedUrl })
      .run();
  };

  // --------------------------------------------------
  // ARTICLE IMAGE UPLOAD
  // --------------------------------------------------

  const handleContentImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    // Allow selecting the same file again
    e.target.value = "";

    if (!file || !editor) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size should be less than 5MB.");
      return;
    }

    // Preserve cursor position before opening file picker
    const savedPosition = editor.state.selection.from;

    setIsUploadingContentImage(true);

    try {
      const uploadData = new FormData();
      uploadData.append("file", file);

      const response = await instance.post(
        "/media/upload",
        uploadData
      );

      const result = response.data?.data ?? response.data;

      const imagePath =
        result?.url ||
        result?.imageUrl ||
        result?.image_url ||
        result?.fileUrl ||
        result?.file_url ||
        result?.path ||
        result?.filePath ||
        result?.file?.url;

      if (!imagePath || typeof imagePath !== "string") {
        console.error(
          "Image upload response:",
          response.data
        );

        throw new Error(
          "Image URL was not found in the upload response."
        );
      }

      const imageUrl = getImageUrl(imagePath);

      // Insert uploaded image at saved cursor position
      editor
        .chain()
        .focus()
        .setTextSelection(savedPosition)
        .setImage({
          src: imageUrl,
          alt: file.name.replace(/\.[^.]+$/, ""),
        })
        .run();

      toast.success("Image inserted into article.");
    } catch (error: any) {
      console.error(
        "Main content image upload error:",
        error?.response?.data || error
      );

      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to upload image."
      );
    } finally {
      setIsUploadingContentImage(false);
    }
  };

  // --------------------------------------------------
  // VALIDATION
  // --------------------------------------------------

  const validate = () => {
    const newErrors: Partial<SeasonFormData> = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.slug.trim()) {
      newErrors.slug = "Slug is required";
    }

    return newErrors;
  };

  // --------------------------------------------------
  // FETCH EXISTING POST FOR EDIT
  // --------------------------------------------------

  useEffect(() => {
    if (!id || !editor) return;

    let cancelled = false;

    const getSinglePost = async () => {
      try {
        const response = await instance.get(`/posts?id=${id}`);

        if (cancelled) return;

        if (response?.data?.success) {
          const data = response.data.data;

          setFormData({
            title: data.title || "",
            slug: data.slug || "",
            excerpt: data.excerpt || "",
            status: data.status || "draft",
            categoryId: data.categoryId
              ? String(data.categoryId)
              : "",
            authorId: data.authorId
              ? String(data.authorId)
              : "",
            featuredImage: data.featuredImage || "",
            seoTitle: data.seoTitle || "",
            seoDescription: data.seoDescription || "",
            canonicalUrl: data.canonicalUrl || "",
            publishedAt: data.publishedAt
              ? data.publishedAt.split("T")[0]
              : "",
          });

          if (data.featuredImage) {
            setImagePreview(
              getImageUrl(data.featuredImage)
            );
          }

          // Load saved article HTML
          editor.commands.setContent(data.content || "");
        }
      } catch (error: any) {
        if (cancelled) return;

        console.error("Error fetching post:", error);

        toast.error(
          error?.response?.data?.message ||
            "Failed to load post data."
        );
      }
    };

    getSinglePost();

    return () => {
      cancelled = true;
    };
  }, [id, editor]);

  // --------------------------------------------------
  // SAVE / UPDATE POST
  // --------------------------------------------------

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);

      toast.warning("Please fill all required fields.");

      return;
    }

    if (!editor) {
      toast.error("Editor is not ready yet.");
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const postPayload = new FormData();

      postPayload.append("title", formData.title);
      postPayload.append("slug", formData.slug);
      postPayload.append("excerpt", formData.excerpt || "");

      // Saves formatting, links, lists and image URLs as HTML
      postPayload.append("content", editor.getHTML());

      postPayload.append("status", formData.status);
      postPayload.append(
        "categoryId",
        formData.categoryId || ""
      );
      postPayload.append("authorId", formData.authorId || "");
      postPayload.append("seoTitle", formData.seoTitle || "");
      postPayload.append(
        "seoDescription",
        formData.seoDescription || ""
      );
      postPayload.append(
        "canonicalUrl",
        formData.canonicalUrl || ""
      );
      postPayload.append(
        "publishedAt",
        formData.publishedAt || ""
      );

      if (selectedImage) {
        postPayload.append("image", selectedImage);
      }

      let response;

      if (type === "Edit" && id) {
        response = await instance.put(
          `/posts?id=${id}`,
          postPayload
        );
      } else {
        response = await instance.post(
          "/posts",
          postPayload
        );
      }

      if (
        response?.status === 200 ||
        response?.status === 201
      ) {
        toast.success(
          `Post ${
            type === "Edit" ? "updated" : "created"
          } successfully!`
        );

        router.push("/admin/posts");
      }
    } catch (error: any) {
      console.error("Post save error:", error);

      toast.error(
        error?.response?.data?.message ||
          "An error occurred while saving the post."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // --------------------------------------------------
  // TOOLBAR BUTTON COMPONENT
  // --------------------------------------------------

  const toolbarButton =
    "inline-flex items-center justify-center gap-1.5 min-h-9 px-2.5 py-2 text-sm rounded-md border border-gray-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed";

  const activeButton = "bg-blue-100 text-[#12344d] border-blue-300";
  const inactiveButton = "bg-white text-gray-700 hover:bg-gray-200";

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="p-4 sm:ml-52">
      <div className="p-6 border-2 shadow-xl rounded-lg mt-14 bg-white">
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-3 mb-6">
          <h2 className="text-xl text-[#12344d] font-bold">
            {type} Blog Post
          </h2>

          <Link
            href="/admin/posts"
            aria-label="Back to posts"
            className="bg-[#12344d] flex justify-center items-center gap-1 text-white py-2 px-4 rounded hover:bg-[#225a81] transition duration-300"
          >
            <IoMdArrowRoundBack size={18} />
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            {/* TITLE */}
            <div className="sm:col-span-2">
              <label className="block mb-2 text-sm font-medium text-gray-900">
                Post Title *
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g. Tracking Tigers in Bandhavgarh"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              />

              {errors.title && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.title}
                </p>
              )}
            </div>

            {/* SLUG */}
            <div className="sm:col-span-2">
              <label className="block mb-2 text-sm font-medium text-gray-900">
                URL Slug *
              </label>

              <input
                type="text"
                name="slug"
                value={formData.slug}
                onChange={handleInputChange}
                placeholder="tracking-tigers-bandhavgarh"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              />

              {errors.slug && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.slug}
                </p>
              )}
            </div>

            {/* EXCERPT */}
            <div className="sm:col-span-2">
              <label className="block mb-2 text-sm font-medium text-gray-900">
                Excerpt / Short Summary
              </label>

              <textarea
                name="excerpt"
                rows={3}
                value={formData.excerpt}
                onChange={handleInputChange}
                placeholder="Brief summary for blog cards..."
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              />
            </div>

            {/* CATEGORY */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">
                Category / Park
              </label>

              <select
                name="categoryId"
                value={formData.categoryId}
                onChange={handleInputChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              >
                <option value="">Select Category</option>

                {categories.map((cat: any) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* AUTHOR */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">
                Author
              </label>

              <select
                name="authorId"
                value={formData.authorId}
                onChange={handleInputChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              >
                <option value="">Select Author</option>

                {authors.map((auth: any) => (
                  <option key={auth.id} value={auth.id}>
                    {auth.name ||
                      `${auth.first_name || ""} ${
                        auth.last_name || ""
                      }`.trim()}
                  </option>
                ))}
              </select>
            </div>

            {/* FEATURED IMAGE */}
            <div className="sm:col-span-2">
              <label className="block mb-2 text-sm font-medium text-gray-900">
                Featured Image
              </label>

              <div className="w-full">
                {imagePreview ? (
                  <div className="relative w-full border border-gray-300 rounded-lg overflow-hidden bg-gray-50">
                    <img
                      src={imagePreview}
                      alt="Featured Preview"
                      className="w-full h-64 object-cover"
                    />

                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="absolute top-3 right-3 bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1.5 rounded-md shadow"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="featuredImage"
                    className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition"
                  >
                    <ImagePlus className="w-10 h-10 mb-4 text-gray-500" />

                    <p className="mb-2 text-sm text-gray-500">
                      <span className="font-semibold">
                        Click to upload
                      </span>{" "}
                      or drag and drop
                    </p>

                    <p className="text-xs text-gray-500">
                      PNG, JPG, JPEG or WEBP
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      Maximum size: 5MB
                    </p>

                    <input
                      id="featuredImage"
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="hidden"
                      onChange={handleImageChange}
                    />
                  </label>
                )}
              </div>
            </div>

            {/* MAIN CONTENT / TIPTAP */}
            <div className="sm:col-span-2">
              <label className="block mb-2 text-sm font-medium text-gray-900">
                Main Content
              </label>

              {editor ? (
                <div className="overflow-hidden border border-gray-300 rounded-lg">
                  {/* TOOLBAR */}
                  <div className="flex flex-wrap items-center gap-2 bg-gray-100 p-3 border-b border-gray-300">
                    {/* Paragraph */}
                    <button
                      type="button"
                      title="Paragraph"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() =>
                        editor.chain().focus().setParagraph().run()
                      }
                      className={`${toolbarButton} ${
                        editor.isActive("paragraph")
                          ? activeButton
                          : inactiveButton
                      }`}
                    >
                      <Pilcrow size={16} />
                      <span>Paragraph</span>
                    </button>

                    {/* H1 */}
                    <button
                      type="button"
                      title="Heading 1"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() =>
                        editor
                          .chain()
                          .focus()
                          .toggleHeading({ level: 1 })
                          .run()
                      }
                      className={`${toolbarButton} ${
                        editor.isActive("heading", { level: 1 })
                          ? activeButton
                          : inactiveButton
                      }`}
                    >
                      <Heading1 size={17} />
                      H1
                    </button>

                    {/* H2 */}
                    <button
                      type="button"
                      title="Heading 2"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() =>
                        editor
                          .chain()
                          .focus()
                          .toggleHeading({ level: 2 })
                          .run()
                      }
                      className={`${toolbarButton} ${
                        editor.isActive("heading", { level: 2 })
                          ? activeButton
                          : inactiveButton
                      }`}
                    >
                      <Heading2 size={17} />
                      H2
                    </button>

                    {/* H3 */}
                    <button
                      type="button"
                      title="Heading 3"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() =>
                        editor
                          .chain()
                          .focus()
                          .toggleHeading({ level: 3 })
                          .run()
                      }
                      className={`${toolbarButton} ${
                        editor.isActive("heading", { level: 3 })
                          ? activeButton
                          : inactiveButton
                      }`}
                    >
                      <Heading3 size={17} />
                      H3
                    </button>

                    <div className="w-px h-7 bg-gray-300 mx-1" />

                    {/* BOLD */}
                    <button
                      type="button"
                      title="Bold"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() =>
                        editor.chain().focus().toggleBold().run()
                      }
                      className={`${toolbarButton} ${
                        editor.isActive("bold")
                          ? activeButton
                          : inactiveButton
                      }`}
                    >
                      <Bold size={17} />
                    </button>

                    {/* ITALIC */}
                    <button
                      type="button"
                      title="Italic"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() =>
                        editor.chain().focus().toggleItalic().run()
                      }
                      className={`${toolbarButton} ${
                        editor.isActive("italic")
                          ? activeButton
                          : inactiveButton
                      }`}
                    >
                      <Italic size={17} />
                    </button>

                    {/* UNDERLINE */}
                    <button
                      type="button"
                      title="Underline"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() =>
                        editor.chain().focus().toggleUnderline().run()
                      }
                      className={`${toolbarButton} ${
                        editor.isActive("underline")
                          ? activeButton
                          : inactiveButton
                      }`}
                    >
                      <UnderlineIcon size={17} />
                    </button>

                    <div className="w-px h-7 bg-gray-300 mx-1" />

                    {/* BULLET LIST */}
                    <button
                      type="button"
                      title="Bullet List"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() =>
                        editor.chain().focus().toggleBulletList().run()
                      }
                      className={`${toolbarButton} ${
                        editor.isActive("bulletList")
                          ? activeButton
                          : inactiveButton
                      }`}
                    >
                      <List size={17} />
                    </button>

                    {/* NUMBERED LIST */}
                    <button
                      type="button"
                      title="Numbered List"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() =>
                        editor.chain().focus().toggleOrderedList().run()
                      }
                      className={`${toolbarButton} ${
                        editor.isActive("orderedList")
                          ? activeButton
                          : inactiveButton
                      }`}
                    >
                      <ListOrdered size={17} />
                    </button>

                    {/* BLOCKQUOTE */}
                    <button
                      type="button"
                      title="Blockquote"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() =>
                        editor.chain().focus().toggleBlockquote().run()
                      }
                      className={`${toolbarButton} ${
                        editor.isActive("blockquote")
                          ? activeButton
                          : inactiveButton
                      }`}
                    >
                      <Quote size={17} />
                    </button>

                    <div className="w-px h-7 bg-gray-300 mx-1" />

                    {/* LINK */}
                    <button
                      type="button"
                      title="Insert or edit link"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={handleSetLink}
                      className={`${toolbarButton} ${
                        editor.isActive("link")
                          ? activeButton
                          : inactiveButton
                      }`}
                    >
                      <LinkIcon size={17} />
                      <span>Link</span>
                    </button>

                    {/* UNLINK */}
                    <button
                      type="button"
                      title="Remove link"
                      disabled={!editor.isActive("link")}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() =>
                        editor
                          .chain()
                          .focus()
                          .extendMarkRange("link")
                          .unsetLink()
                          .run()
                      }
                      className={`${toolbarButton} ${inactiveButton}`}
                    >
                      <Unlink size={17} />
                    </button>

                    {/* ARTICLE IMAGE */}
                    <button
                      type="button"
                      title="Insert image into article"
                      disabled={isUploadingContentImage}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() =>
                        contentImageInputRef.current?.click()
                      }
                      className={`${toolbarButton} ${inactiveButton}`}
                    >
                      <ImagePlus size={17} />
                      <span>
                        {isUploadingContentImage
                          ? "Uploading..."
                          : "Image"}
                      </span>
                    </button>

                    {/* HIDDEN IMAGE INPUT */}
                    <input
                      ref={contentImageInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      className="hidden"
                      onChange={handleContentImageUpload}
                    />

                    <div className="w-px h-7 bg-gray-300 mx-1" />

                    {/* UNDO */}
                    <button
                      type="button"
                      title="Undo"
                      disabled={!editor.can().undo()}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() =>
                        editor.chain().focus().undo().run()
                      }
                      className={`${toolbarButton} ${inactiveButton}`}
                    >
                      <Undo2 size={17} />
                    </button>

                    {/* REDO */}
                    <button
                      type="button"
                      title="Redo"
                      disabled={!editor.can().redo()}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() =>
                        editor.chain().focus().redo().run()
                      }
                      className={`${toolbarButton} ${inactiveButton}`}
                    >
                      <Redo2 size={17} />
                    </button>
                  </div>

                  {/* EDITOR CONTENT */}
                  <div className="p-4 min-h-[300px] bg-white text-gray-900">
                    <EditorContent
                      editor={editor}
                      className="prose prose-lg max-w-none min-h-[250px] focus:outline-none
                        [&_.tiptap-content]:min-h-[250px]
                        [&_.tiptap-content]:outline-none
                        [&_.tiptap-content_h1]:text-3xl
                        [&_.tiptap-content_h1]:font-bold
                        [&_.tiptap-content_h2]:text-2xl
                        [&_.tiptap-content_h2]:font-bold
                        [&_.tiptap-content_h3]:text-xl
                        [&_.tiptap-content_h3]:font-semibold
                        [&_.tiptap-content_p]:my-3
                        [&_.tiptap-content_ul]:list-disc
                        [&_.tiptap-content_ul]:pl-6
                        [&_.tiptap-content_ol]:list-decimal
                        [&_.tiptap-content_ol]:pl-6
                        [&_.tiptap-content_blockquote]:border-l-4
                        [&_.tiptap-content_blockquote]:border-gray-400
                        [&_.tiptap-content_blockquote]:pl-4
                        [&_.tiptap-content_blockquote]:italic
                        [&_.tiptap-content_a]:text-blue-600
                        [&_.tiptap-content_a]:underline
                        [&_.tiptap-content_.article-content-image]:max-w-full
                        [&_.tiptap-content_.article-content-image]:h-auto
                        [&_.tiptap-content_.article-content-image]:my-4"
                    />
                  </div>
                </div>
              ) : (
                <div className="border border-gray-300 rounded-lg p-6 text-center text-gray-500">
                  Loading editor...
                </div>
              )}

              <p className="text-xs text-gray-500 mt-2">
                Select text before applying formatting or inserting a link.
                Article images are uploaded to the server before insertion.
              </p>
            </div>

            {/* SEO SETTINGS */}
            <div className="sm:col-span-2 border-t pt-4 mt-4">
              <h3 className="text-lg font-semibold text-[#12344d] mb-4">
                SEO &amp; Metadata Settings
              </h3>
            </div>

            {/* SEO TITLE */}
            <div className="sm:col-span-2">
              <label className="block mb-2 text-sm font-medium text-gray-900">
                SEO Title
              </label>

              <input
                type="text"
                name="seoTitle"
                value={formData.seoTitle}
                onChange={handleInputChange}
                placeholder="Custom title for Google search results"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              />
            </div>

            {/* SEO DESCRIPTION */}
            <div className="sm:col-span-2">
              <label className="block mb-2 text-sm font-medium text-gray-900">
                SEO Meta Description
              </label>

              <textarea
                name="seoDescription"
                rows={2}
                value={formData.seoDescription}
                onChange={handleInputChange}
                placeholder="150-160 characters summary for search engines..."
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              />
            </div>

            {/* STATUS */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">
                Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="scheduled">Scheduled</option>
              </select>
            </div>

            {/* PUBLISH DATE */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">
                Publish Date
              </label>

              <input
                type="date"
                name="publishedAt"
                value={formData.publishedAt}
                onChange={handleInputChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              />
            </div>
          </div>

          {/* SUBMIT */}
          <div className="flex justify-end mt-6">
            <button
              type="submit"
              disabled={isSubmitting || isUploadingContentImage}
              className="inline-flex items-center px-6 py-2.5 text-sm font-medium text-white rounded-lg bg-[#12344d] hover:bg-[#225a81] transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <ButtonLoader />
              ) : type === "Edit" ? (
                "Update Post"
              ) : (
                "Publish Post"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Add_Post;