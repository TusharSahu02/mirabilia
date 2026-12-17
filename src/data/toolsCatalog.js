/**
 * Mirabilia Browser-Local Instrumentarium Catalog
 * Complete 12-category index, featured specimens, quick actions,
 * top-16 curated utilities, and local file-type detection rules.
 */

export const CATEGORIES = [
  {
    id: "images",
    index: "01",
    name: "Images",
    title: "Image tools",
    tagline: "Edit, convert, optimize and transform images locally.",
    totalCount: 99,
    layout: "bento",
    accentName: "Amber",
  },
  {
    id: "pdf",
    index: "02",
    name: "PDF",
    title: "PDF tools",
    tagline:
      "Work with PDFs privately. Merge, split, organize, sign and convert.",
    totalCount: 62,
    layout: "tinted-band",
    accentName: "Coral",
  },
  {
    id: "data",
    index: "03",
    name: "Data",
    title: "Data tools",
    tagline: "Explore, clean, chart and convert CSV and JSON.",
    totalCount: 38,
    layout: "split-workbench",
    accentName: "Mint",
  },
  {
    id: "developer",
    index: "04",
    name: "Developer",
    title: "Developer tools",
    tagline: "Formatters, encoders, decoders, generators and references.",
    totalCount: 134,
    layout: "mono-index",
    accentName: "Cobalt",
  },
  {
    id: "text",
    index: "05",
    name: "Text",
    title: "Text tools",
    tagline: "Write, clean, count and transform text.",
    totalCount: 69,
    layout: "editorial-row",
    accentName: "Apricot",
  },
  {
    id: "design",
    index: "06",
    name: "Design",
    title: "Design tools",
    tagline: "Color, gradients, CSS, SVG and typography.",
    totalCount: 45,
    layout: "swatch-stage",
    accentName: "Orchid",
  },
  {
    id: "files",
    index: "07",
    name: "Files",
    title: "File tools",
    tagline: "Inspect, archive, rename, compare and analyze files.",
    totalCount: 17,
    layout: "snap-swimlane",
    accentName: "Lime",
  },
  {
    id: "utilities",
    index: "08",
    name: "Utilities",
    title: "Utilities",
    tagline: "Unit converters and everyday calculators.",
    totalCount: 91,
    layout: "utility-matrix",
    accentName: "Cyan",
  },
  {
    id: "business",
    index: "09",
    name: "Business",
    title: "Business tools",
    tagline: "Invoices, receipts, quotes and the numbers behind a business.",
    totalCount: 32,
    layout: "document-specimen",
    accentName: "Gold",
  },
  {
    id: "social",
    index: "10",
    name: "Social",
    title: "Social media tools",
    tagline:
      "Post images, captions, hashtags and character limits for every platform.",
    totalCount: 33,
    layout: "aspect-tiles",
    accentName: "Rose",
  },
  {
    id: "media",
    index: "11",
    name: "Media",
    title: "Media tools",
    tagline: "Inspect and trim audio, extract video frames, make GIFs.",
    totalCount: 41,
    layout: "waveform-strip",
    accentName: "Iris",
  },
  {
    id: "security",
    index: "12",
    name: "Security",
    title: "Privacy & Security tools",
    tagline:
      "Generate keys, redact sensitive text, inspect tokens and strip metadata.",
    totalCount: 36,
    layout: "privacy-pillars",
    accentName: "Teal",
  },
];

export const TOTAL_TOOLS_COUNT = CATEGORIES.reduce(
  (sum, c) => sum + c.totalCount,
  0,
);

export const DROP_FILE_TYPES = [
  {
    id: "image",
    label: "Image",
    exts: [".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif", ".bmp"],
    category: "images",
    recommendedSlugs: [
      "photo-editor",
      "image-compressor",
      "image-converter",
      "exif-remover",
    ],
  },
  {
    id: "pdf",
    label: "PDF",
    exts: [".pdf"],
    category: "pdf",
    recommendedSlugs: ["pdf-editor", "compress-pdf", "merge-pdf", "split-pdf"],
  },
  {
    id: "csv",
    label: "CSV",
    exts: [".csv", ".tsv"],
    category: "data",
    recommendedSlugs: [
      "csv-studio",
      "csv-cleaner",
      "csv-charts",
      "duplicate-row-finder",
    ],
  },
  {
    id: "json",
    label: "JSON",
    exts: [".json", ".geojson", ".ndjson"],
    category: "data",
    recommendedSlugs: [
      "json-formatter",
      "json-studio",
      "yaml-json",
      "diff-checker",
    ],
  },
  {
    id: "zip",
    label: "ZIP",
    exts: [".zip", ".tar", ".gz"],
    category: "files",
    recommendedSlugs: [
      "zip-extractor",
      "file-inspector",
      "file-type-detector",
      "zip-creator",
    ],
  },
  {
    id: "text",
    label: "Text",
    exts: [".txt", ".md", ".markdown", ".tex", ".log", ".sql", ".yaml", ".yml"],
    category: "text",
    recommendedSlugs: [
      "markdown-editor",
      "text-cleaner",
      "word-counter",
      "text-redactor",
    ],
  },
  {
    id: "audio",
    label: "Audio",
    exts: [".mp3", ".wav", ".ogg", ".flac", ".m4a", ".aac"],
    category: "media",
    recommendedSlugs: [
      "audio-inspector",
      "audio-trimmer",
      "waveform-viewer",
      "audio-spectrogram",
    ],
  },
  {
    id: "video",
    label: "Video",
    exts: [".mp4", ".webm", ".mov", ".mkv", ".avi"],
    category: "media",
    recommendedSlugs: [
      "video-frame-extractor",
      "video-to-gif",
      "trim-video",
      "compress-video",
    ],
  },
  {
    id: "svg",
    label: "SVG",
    exts: [".svg"],
    category: "images",
    recommendedSlugs: [
      "image-converter",
      "file-inspector",
      "color-picker",
      "image-optimizer",
    ],
  },
  {
    id: "font",
    label: "Font",
    exts: [".woff", ".woff2", ".ttf", ".otf"],
    category: "design",
    recommendedSlugs: [
      "font-pairing",
      "type-scale",
      "file-inspector",
      "file-type-detector",
    ],
  },
];

export const TOOLS = [
  // 01. IMAGES
  {
    slug: "photo-editor",
    name: "Photo Editor",
    category: "images",
    badge: "Images",
    shortDesc: "Crop, adjust, filter, annotate and layer photos",
    featured: true,
    rank: 1,
    quickAction: true,
    previewType: "image-adjust",
    runner: "image-inspector",
    tags: ["crop", "filters", "brightness", "contrast", "layers", "png", "jpg"],
  },
  {
    slug: "screenshot-studio",
    name: "Screenshot Studio",
    category: "images",
    badge: "Images",
    shortDesc: "Frame screenshots with backgrounds, shadows and annotations",
    featured: true,
    previewType: "screenshot-frame",
    runner: "image-inspector",
    tags: ["mockup", "frame", "shadow", "presentation", "png"],
  },
  {
    slug: "image-compressor",
    name: "Image Compressor",
    category: "images",
    badge: "Images",
    shortDesc: "Make images smaller with a live quality preview",
    featured: true,
    rank: 2,
    quickAction: true,
    previewType: "size-delta",
    previewMeta: { before: "4.2 MB", after: "980 KB", savings: "-77%" },
    runner: "image-inspector",
    tags: ["shrink", "optimize", "webp", "jpeg", "size", "quality"],
  },
  {
    slug: "image-converter",
    name: "Image Converter",
    category: "images",
    badge: "Image · SVG",
    shortDesc: "Convert between PNG, JPEG, WebP and AVIF",
    rank: 3,
    quickAction: true,
    runner: "image-inspector",
    tags: ["png", "webp", "avif", "jpg", "svg", "format"],
  },
  {
    slug: "image-resizer",
    name: "Image Resizer",
    category: "images",
    badge: "Image",
    shortDesc: "Resize by pixels or percentage with aspect lock",
    runner: "image-inspector",
    tags: ["dimensions", "scale", "width", "height", "aspect"],
  },
  {
    slug: "image-cropper",
    name: "Image Cropper",
    category: "images",
    badge: "Image",
    shortDesc: "Crop to any aspect ratio, then export",
    runner: "image-inspector",
    tags: ["trim", "16:9", "1:1", "4:5", "cut"],
  },
  {
    slug: "image-rotator",
    name: "Image Rotator",
    category: "images",
    badge: "Image",
    shortDesc: "Rotate, flip and straighten images",
    runner: "image-inspector",
    tags: ["flip", "mirror", "90deg", "orientation"],
  },
  {
    slug: "image-metadata",
    name: "Image Metadata",
    category: "images",
    badge: "Image",
    shortDesc: "Inspect EXIF, camera, GPS and dimensions",
    runner: "image-inspector",
    tags: ["exif", "gps", "camera", "lens", "iso"],
  },
  {
    slug: "remove-metadata",
    name: "Remove Metadata",
    category: "images",
    badge: "Privacy",
    shortDesc: "Strip EXIF and GPS data without re-encoding",
    runner: "image-inspector",
    tags: ["strip", "clean", "gps", "privacy", "exif"],
  },
  {
    slug: "image-optimizer",
    name: "Image Optimizer",
    category: "images",
    badge: "Web",
    shortDesc: "One-click WebP optimization for the web",
    runner: "image-inspector",
    tags: ["webp", "lighthouse", "performance", "compress"],
  },
  {
    slug: "batch-resize",
    name: "Batch Resize",
    category: "images",
    badge: "Batch",
    shortDesc: "Resize dozens of images at once",
    runner: "image-inspector",
    tags: ["bulk", "multiple", "dimensions", "zip"],
  },

  // 02. PDF
  {
    slug: "pdf-editor",
    name: "PDF Editor",
    category: "pdf",
    badge: "PDF",
    shortDesc:
      "Add text, images and signatures, fill forms, organize pages and redact PDFs",
    featured: true,
    rank: 5,
    previewType: "pdf-sign",
    runner: "file-inspector",
    tags: ["sign", "annotate", "fill", "redact", "form"],
  },
  {
    slug: "pdf-studio",
    name: "PDF Studio",
    category: "pdf",
    badge: "PDF",
    shortDesc: "Organize, annotate, sign and watermark, all in one workspace",
    featured: true,
    previewType: "pdf-pages",
    runner: "file-inspector",
    tags: ["pages", "watermark", "reorder", "workspace"],
  },
  {
    slug: "compress-pdf",
    name: "Compress PDF",
    category: "pdf",
    badge: "PDF",
    shortDesc: "Reduce PDF file size locally",
    featured: true,
    rank: 6,
    quickAction: true,
    previewType: "size-delta",
    previewMeta: { before: "12.4 MB", after: "3.2 MB", savings: "-74%" },
    runner: "file-inspector",
    tags: ["shrink", "email", "size", "optimize"],
  },
  {
    slug: "merge-pdf",
    name: "Merge PDF",
    category: "pdf",
    badge: "PDF",
    shortDesc: "Combine multiple PDFs in any order into one document",
    rank: 4,
    quickAction: true,
    runner: "file-inspector",
    tags: ["combine", "join", "bind", "append"],
  },
  {
    slug: "split-pdf",
    name: "Split PDF",
    category: "pdf",
    badge: "PDF",
    shortDesc: "Split by ranges, every page or every N pages",
    rank: 7,
    quickAction: true,
    runner: "file-inspector",
    tags: ["separate", "divide", "ranges", "pages"],
  },
  {
    slug: "unlock-pdf",
    name: "Unlock PDF",
    category: "pdf",
    badge: "PDF",
    shortDesc:
      "Remove owner restrictions and open password-protected PDFs locally",
    rank: 8,
    runner: "file-inspector",
    tags: ["decrypt", "password", "permissions"],
  },
  {
    slug: "images-to-pdf",
    name: "Images to PDF",
    category: "pdf",
    badge: "Convert",
    shortDesc: "Combine images into a single PDF",
    runner: "file-inspector",
    tags: ["jpg", "png", "scan", "document"],
  },
  {
    slug: "pdf-viewer",
    name: "PDF Viewer",
    category: "pdf",
    badge: "Reader",
    shortDesc: "Fast, private PDF reading with zoom and search",
    runner: "file-inspector",
    tags: ["read", "inspect", "search"],
  },
  {
    slug: "extract-pages",
    name: "Extract Pages",
    category: "pdf",
    badge: "Pages",
    shortDesc: "Pick pages and save them as a new PDF",
    runner: "file-inspector",
    tags: ["select", "export", "subset"],
  },
  {
    slug: "delete-pages",
    name: "Delete Pages",
    category: "pdf",
    badge: "Pages",
    shortDesc: "Remove unwanted pages",
    runner: "file-inspector",
    tags: ["remove", "trim", "clean"],
  },
  {
    slug: "reorder-pages",
    name: "Reorder Pages",
    category: "pdf",
    badge: "Pages",
    shortDesc: "Drag pages into a new order",
    runner: "file-inspector",
    tags: ["sort", "arrange", "sequence"],
  },
  {
    slug: "rotate-pages",
    name: "Rotate Pages",
    category: "pdf",
    badge: "Pages",
    shortDesc: "Turn individual pages or all of them",
    runner: "file-inspector",
    tags: ["landscape", "portrait", "orientation"],
  },

  // 03. DATA
  {
    slug: "csv-studio",
    name: "CSV Studio",
    category: "data",
    badge: "Data",
    shortDesc: "Explore, profile, clean, chart and export tabular data",
    featured: true,
    quickAction: true,
    previewType: "csv-table",
    runner: "json-formatter",
    tags: ["table", "spreadsheet", "tsv", "columns", "filter"],
  },
  {
    slug: "json-studio",
    name: "JSON Studio",
    category: "data",
    badge: "Data",
    shortDesc: "Format, validate, explore and convert JSON",
    featured: true,
    previewType: "json-code",
    runner: "json-formatter",
    tags: ["tree", "schema", "validate", "prettify", "minify"],
  },
  {
    slug: "json-formatter",
    name: "JSON Formatter",
    category: "data",
    badge: "Data",
    shortDesc: "Pretty-print, minify and validate JSON syntax with key counts",
    rank: 9,
    quickAction: true,
    runner: "json-formatter",
    tags: ["format", "lint", "indent", "parse"],
  },
  {
    slug: "csv-analyzer",
    name: "CSV Analyzer",
    category: "data",
    badge: "Profile",
    shortDesc: "Column types, statistics, distributions and outliers",
    runner: "json-formatter",
    tags: ["stats", "nulls", "types", "summary"],
  },
  {
    slug: "csv-cleaner",
    name: "CSV Cleaner",
    category: "data",
    badge: "Clean",
    shortDesc: "Trim, dedupe, rename, split and convert columns",
    runner: "json-formatter",
    tags: ["whitespace", "dedupe", "normalize"],
  },
  {
    slug: "csv-charts",
    name: "CSV Charts",
    category: "data",
    badge: "Charts",
    shortDesc: "Bar, line, histogram, scatter and pie charts",
    runner: "json-formatter",
    tags: ["plot", "graph", "visualize", "svg"],
  },
  {
    slug: "duplicate-row-finder",
    name: "Duplicate Row Finder",
    category: "data",
    badge: "Dedupe",
    shortDesc: "Count and remove exact duplicate rows",
    runner: "json-formatter",
    tags: ["unique", "deduplicate", "rows"],
  },
  {
    slug: "missing-value-analyzer",
    name: "Missing Value Analyzer",
    category: "data",
    badge: "Audit",
    shortDesc: "Find empty cells per column at a glance",
    runner: "json-formatter",
    tags: ["null", "empty", "completeness"],
  },
  {
    slug: "column-splitter",
    name: "Column Splitter",
    category: "data",
    badge: "Transform",
    shortDesc: "Split one column into several by a delimiter",
    runner: "json-formatter",
    tags: ["delimiter", "parse", "columns"],
  },

  // 04. DEVELOPER
  {
    slug: "regex-tester",
    name: "Regex Tester",
    category: "developer",
    badge: "Developer",
    shortDesc: "Live matching, capture groups and replace",
    featured: true,
    rank: 10,
    previewType: "regex-box",
    runner: "regex-tester",
    tags: ["regular expression", "match", "groups", "flags"],
  },
  {
    slug: "diff-checker",
    name: "Diff Checker",
    category: "developer",
    badge: "Compare",
    shortDesc: "Compare text, JSON or code side by side",
    rank: 11,
    runner: "text-workbench",
    tags: ["compare", "merge", "patch", "lines"],
  },
  {
    slug: "jwt-decoder",
    name: "JWT Decoder",
    category: "developer",
    badge: "Auth",
    shortDesc: "Decode header and claims, verify HMAC signatures",
    runner: "codec-workbench",
    tags: ["token", "bearer", "claims", "exp", "hs256"],
  },
  {
    slug: "base64-encoder",
    name: "Base64 Encoder",
    category: "developer",
    badge: "Codec",
    shortDesc: "Encode text or files as Base64 and data URLs",
    rank: 15,
    runner: "codec-workbench",
    tags: ["data-url", "encode", "binary", "utf8"],
  },
  {
    slug: "base64-decoder",
    name: "Base64 Decoder",
    category: "developer",
    badge: "Codec",
    shortDesc: "Decode Base64 back to text or a file",
    runner: "codec-workbench",
    tags: ["decode", "atob", "binary"],
  },
  {
    slug: "url-encoder",
    name: "URL Encoder",
    category: "developer",
    badge: "Web",
    shortDesc: "Percent-encode text and parse query strings",
    runner: "codec-workbench",
    tags: ["uri", "query", "params", "encodeuricomponent"],
  },
  {
    slug: "url-decoder",
    name: "URL Decoder",
    category: "developer",
    badge: "Web",
    shortDesc: "Decode percent-encoded URLs and parameters",
    runner: "codec-workbench",
    tags: ["uri", "decode", "params"],
  },
  {
    slug: "html-encoder",
    name: "HTML Encoder",
    category: "developer",
    badge: "Markup",
    shortDesc: "Escape text as HTML entities",
    runner: "codec-workbench",
    tags: ["escape", "xss", "entities"],
  },
  {
    slug: "hash-generator",
    name: "Hash Generator",
    category: "developer",
    badge: "Crypto",
    shortDesc: "SHA-1, SHA-256, SHA-384, SHA-512 and HMAC",
    runner: "security-generator",
    tags: ["sha256", "checksum", "digest", "hmac"],
  },
  {
    slug: "uuid-generator",
    name: "UUID Generator",
    category: "developer",
    badge: "IDs",
    shortDesc: "Generate UUID v4 and time-ordered v7 IDs",
    rank: 14,
    runner: "security-generator",
    tags: ["guid", "uuidv4", "uuidv7", "random"],
  },
  {
    slug: "nano-id-generator",
    name: "Nano ID Generator",
    category: "developer",
    badge: "IDs",
    shortDesc: "Short, URL-safe random IDs with custom alphabets",
    runner: "security-generator",
    tags: ["nanoid", "slug", "short-id"],
  },
  {
    slug: "timestamp-converter",
    name: "Timestamp Converter",
    category: "developer",
    badge: "Time",
    shortDesc: "Unix time, ISO 8601 and time zones",
    rank: 16,
    runner: "unit-timestamp",
    tags: ["epoch", "iso8601", "utc", "unix"],
  },
  {
    slug: "sql-formatter",
    name: "SQL Formatter",
    category: "developer",
    badge: "SQL",
    shortDesc: "Format and highlight SQL for many dialects",
    runner: "json-formatter",
    tags: ["postgres", "mysql", "sqlite", "query"],
  },
  {
    slug: "yaml-json",
    name: "YAML / JSON Converter",
    category: "developer",
    badge: "Config",
    shortDesc: "Convert between YAML and JSON both ways",
    runner: "json-formatter",
    tags: ["kubernetes", "docker", "config"],
  },

  // 05. TEXT
  {
    slug: "markdown-editor",
    name: "Markdown Editor",
    category: "text",
    badge: "Text",
    shortDesc: "Write Markdown with a live, sanitized preview",
    featured: true,
    previewType: "markdown-split",
    runner: "text-workbench",
    tags: ["md", "gfm", "preview", "write"],
  },
  {
    slug: "latex-editor",
    name: "LaTeX Editor",
    category: "text",
    badge: "Text",
    shortDesc:
      "Write LaTeX and compile real PDFs in your browser with TeX Live",
    featured: true,
    previewType: "latex-formula",
    runner: "text-workbench",
    tags: ["math", "tex", "academic", "pdf"],
  },
  {
    slug: "text-cleaner",
    name: "Text Cleaner",
    category: "text",
    badge: "Text",
    shortDesc: "Trim, dedupe, sort and clean up messy text",
    featured: true,
    previewType: "text-stats",
    runner: "text-workbench",
    tags: ["whitespace", "normalize", "dedupe", "lines"],
  },
  {
    slug: "word-counter",
    name: "Word Counter",
    category: "text",
    badge: "Count",
    shortDesc: "Count words, characters, sentences and reading time live",
    quickAction: true,
    runner: "text-workbench",
    tags: ["characters", "reading time", "paragraphs"],
  },
  {
    slug: "text-analyzer",
    name: "Text Analyzer",
    category: "text",
    badge: "Metrics",
    shortDesc: "Words, sentences, paragraphs, reading time",
    runner: "text-workbench",
    tags: ["density", "syllables", "readability"],
  },
  {
    slug: "character-counter",
    name: "Character Counter",
    category: "text",
    badge: "Bytes",
    shortDesc: "Characters with and without spaces, UTF-8 bytes",
    runner: "text-workbench",
    tags: ["bytes", "utf8", "length"],
  },
  {
    slug: "remove-duplicate-lines",
    name: "Remove Duplicate Lines",
    category: "text",
    badge: "Lines",
    shortDesc: "Keep the first of every repeated line",
    runner: "text-workbench",
    tags: ["unique", "list", "dedupe"],
  },
  {
    slug: "sort-lines",
    name: "Sort Lines",
    category: "text",
    badge: "Lines",
    shortDesc: "Alphabetical, natural or by length",
    runner: "text-workbench",
    tags: ["alphabetize", "order", "natural"],
  },
  {
    slug: "extract-urls",
    name: "Extract URLs",
    category: "text",
    badge: "Extract",
    shortDesc: "Pull every link out of text",
    runner: "text-workbench",
    tags: ["links", "http", "scrape"],
  },
  {
    slug: "extract-emails",
    name: "Extract Emails",
    category: "text",
    badge: "Extract",
    shortDesc: "Find every email address",
    runner: "text-workbench",
    tags: ["contacts", "addresses", "parse"],
  },

  // 06. DESIGN
  {
    slug: "color-picker",
    name: "Color Picker",
    category: "design",
    badge: "Design",
    shortDesc: "Pick and convert HEX, RGB, HSL, HSV and OKLCH",
    featured: true,
    previewType: "oklch-swatch",
    runner: "color-studio",
    tags: ["oklch", "hex", "rgb", "hsl", "eyedropper"],
  },
  {
    slug: "gradient-generator",
    name: "Gradient Generator",
    category: "design",
    badge: "Design",
    shortDesc: "Linear, radial and conic CSS gradients",
    featured: true,
    previewType: "gradient-bar",
    runner: "color-studio",
    tags: ["css", "linear", "radial", "conic", "stops"],
  },
  {
    slug: "palette-generator",
    name: "Palette Generator",
    category: "design",
    badge: "Palette",
    shortDesc: "Harmonies, shades, tints and full scales",
    runner: "color-studio",
    tags: ["shades", "tints", "tokens", "scale"],
  },
  {
    slug: "shadow-generator",
    name: "Shadow Generator",
    category: "design",
    badge: "CSS",
    shortDesc: "Layered CSS box-shadows with live preview",
    runner: "color-studio",
    tags: ["elevation", "offset", "box-shadow"],
  },
  {
    slug: "contrast-checker",
    name: "Contrast Checker",
    category: "design",
    badge: "WCAG",
    shortDesc: "WCAG 2 contrast ratio for text and UI",
    runner: "color-studio",
    tags: ["a11y", "aa", "aaa", "accessibility"],
  },
  {
    slug: "type-scale",
    name: "Type Scale",
    category: "design",
    badge: "Type",
    shortDesc: "Modular typographic scale as CSS",
    runner: "color-studio",
    tags: ["rem", "clamp", "ratio", "typography"],
  },
  {
    slug: "font-pairing",
    name: "Font Pairing",
    category: "design",
    badge: "Fonts",
    shortDesc: "Try heading and body font combinations",
    runner: "color-studio",
    tags: ["serif", "sans", "mono", "specimen"],
  },

  // 07. FILES
  {
    slug: "file-inspector",
    name: "File Inspector",
    category: "files",
    badge: "Inspect",
    shortDesc: "Type, signature, metadata and hex for any file",
    featured: true,
    runner: "file-inspector",
    tags: ["hex", "magic bytes", "mime", "size"],
  },
  {
    slug: "zip-extractor",
    name: "ZIP Extractor",
    category: "files",
    badge: "Archive",
    shortDesc: "Browse a ZIP and extract selected files",
    featured: true,
    runner: "file-inspector",
    tags: ["unzip", "archive", "extract", "browse"],
  },
  {
    slug: "batch-image-processor",
    name: "Batch Image Processor",
    category: "files",
    badge: "Batch",
    shortDesc: "Resize, convert and compress many images to a ZIP",
    featured: true,
    runner: "image-inspector",
    tags: ["bulk", "zip", "webp", "resize"],
  },
  {
    slug: "zip-creator",
    name: "ZIP Creator",
    category: "files",
    badge: "Archive",
    shortDesc: "Bundle files and folders into a ZIP",
    quickAction: true,
    runner: "file-inspector",
    tags: ["compress", "archive", "bundle"],
  },
  {
    slug: "file-type-detector",
    name: "File Type Detector",
    category: "files",
    badge: "Magic Bytes",
    shortDesc: "Identify a file by its contents, not its name",
    runner: "file-inspector",
    tags: ["header", "signature", "extension"],
  },

  // 08. UTILITIES
  {
    slug: "scientific-calculator",
    name: "Scientific Calculator Pro",
    category: "utilities",
    badge: "Math",
    shortDesc:
      "Full scientific calculator: trig, logs, powers, roots, factorials, memory and history",
    featured: true,
    runner: "unit-timestamp",
    tags: ["math", "trig", "log", "factorial", "ncr"],
  },
  {
    slug: "unit-converter",
    name: "Unit Converter",
    category: "utilities",
    badge: "Convert",
    shortDesc: "Length, mass, temperature, data, speed and more",
    quickAction: true,
    runner: "unit-timestamp",
    tags: ["metric", "imperial", "bytes", "temperature"],
  },
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    category: "utilities",
    badge: "Utilities",
    shortDesc: "Links, text, Wi-Fi, contacts and more, PNG or SVG",
    rank: 12,
    runner: "qr-generator",
    tags: ["qr", "wifi", "vcard", "svg", "png"],
  },
  {
    slug: "compound-interest",
    name: "Compound Interest",
    category: "utilities",
    badge: "Finance",
    shortDesc: "Growth with contributions, year by year",
    runner: "unit-timestamp",
    tags: ["savings", "apr", "schedule", "growth"],
  },
  {
    slug: "unix-timestamp",
    name: "Unix Timestamp",
    category: "utilities",
    badge: "Epoch",
    shortDesc: "Current epoch time and conversions",
    runner: "unit-timestamp",
    tags: ["seconds", "milliseconds", "utc"],
  },
  {
    slug: "aspect-ratio-calculator",
    name: "Aspect Ratio Calculator",
    category: "utilities",
    badge: "Ratio",
    shortDesc: "Calculate and scale dimensions by ratio",
    runner: "unit-timestamp",
    tags: ["16:9", "4:3", "resolution", "pixels"],
  },

  // 09. BUSINESS
  {
    slug: "invoice-generator",
    name: "Invoice Generator",
    category: "business",
    badge: "Business",
    shortDesc:
      "Professional invoices with line items, tax and discounts, saved as PDF",
    featured: true,
    previewType: "invoice-doc",
    runner: "unit-timestamp",
    tags: ["billing", "pdf", "tax", "freelance", "client"],
  },
  {
    slug: "receipt-generator",
    name: "Receipt Generator",
    category: "business",
    badge: "Business",
    shortDesc: "Payment receipts as printable PDFs",
    featured: true,
    previewType: "receipt-doc",
    runner: "unit-timestamp",
    tags: ["pos", "payment", "print", "pdf"],
  },
  {
    slug: "simple-bill-generator",
    name: "Simple Bill Generator",
    category: "business",
    badge: "Billing",
    shortDesc: "A quick bill for a customer",
    runner: "unit-timestamp",
    tags: ["bill", "quote", "estimate"],
  },
  {
    slug: "expense-report",
    name: "Expense Report",
    category: "business",
    badge: "Expenses",
    shortDesc: "Itemized expenses for reimbursement",
    runner: "unit-timestamp",
    tags: ["reimbursement", "travel", "ledger"],
  },
  {
    slug: "profit-margin-calculator",
    name: "Profit Margin Calculator",
    category: "business",
    badge: "Margin",
    shortDesc: "Margin, markup and profit from cost and price",
    runner: "unit-timestamp",
    tags: ["gross margin", "pricing", "profit"],
  },
  {
    slug: "break-even-calculator",
    name: "Break-even Calculator",
    category: "business",
    badge: "Forecast",
    shortDesc: "Units and revenue needed to cover costs",
    runner: "unit-timestamp",
    tags: ["fixed cost", "unit economics", "units"],
  },

  // 10. SOCIAL
  {
    slug: "social-image-maker",
    name: "Social Image Maker",
    category: "social",
    badge: "Social",
    shortDesc: "Post images for every platform, photo, background, headline",
    featured: true,
    previewType: "aspect-ratios",
    runner: "image-inspector",
    tags: ["1:1", "9:16", "16:9", "banner", "og"],
  },
  {
    slug: "social-character-counter",
    name: "Social Character Counter",
    category: "social",
    badge: "Social",
    shortDesc:
      "Live limits for X, Instagram, LinkedIn, TikTok, YouTube, SEO and SMS",
    featured: true,
    previewType: "social-limits",
    runner: "text-workbench",
    tags: ["x", "twitter", "linkedin", "instagram", "seo"],
  },
  {
    slug: "caption-formatter",
    name: "Caption Formatter",
    category: "social",
    badge: "Social",
    shortDesc: "Instagram-safe line breaks and tidy hashtags",
    featured: true,
    runner: "text-workbench",
    tags: ["instagram", "hashtags", "spacing"],
  },
  {
    slug: "social-image-resizer",
    name: "Social Image Resizer",
    category: "social",
    badge: "Safe Areas",
    shortDesc: "Fit a photo to any platform size with safe areas",
    runner: "image-inspector",
    tags: ["1080x1080", "1200x630", "crop"],
  },
  {
    slug: "open-graph-image",
    name: "Open Graph Image (1200x630)",
    category: "social",
    badge: "OG Card",
    shortDesc: "Link-preview images for websites and blogs",
    runner: "image-inspector",
    tags: ["meta", "twitter card", "preview"],
  },
  {
    slug: "profile-picture-maker",
    name: "Profile Picture Maker",
    category: "social",
    badge: "Avatar",
    shortDesc: "Square or round avatars from any photo",
    runner: "image-inspector",
    tags: ["avatar", "circle", "headshot"],
  },

  // 11. MEDIA
  {
    slug: "audio-inspector",
    name: "Audio Inspector",
    category: "media",
    badge: "Media",
    shortDesc: "Format, duration, sample rate, tags and waveform",
    featured: true,
    previewType: "waveform",
    runner: "file-inspector",
    tags: ["wav", "mp3", "sample rate", "bitrate", "waveform"],
  },
  {
    slug: "audio-trimmer",
    name: "Audio Trimmer",
    category: "media",
    badge: "Media",
    shortDesc: "Cut a section of audio and save it as WAV",
    featured: true,
    previewType: "trim-region",
    runner: "file-inspector",
    tags: ["cut", "clip", "wav", "fade"],
  },
  {
    slug: "video-frame-extractor",
    name: "Video Frame Extractor",
    category: "media",
    badge: "Media",
    shortDesc: "Save frames at any time or interval as images",
    featured: true,
    previewType: "filmstrip",
    runner: "file-inspector",
    tags: ["frames", "png", "thumbnail", "mp4"],
  },
  {
    slug: "waveform-viewer",
    name: "Waveform Viewer",
    category: "media",
    badge: "Audio",
    shortDesc: "Render a waveform image for any audio file",
    runner: "file-inspector",
    tags: ["peaks", "png", "svg", "podcast"],
  },
  {
    slug: "video-to-gif",
    name: "Video to GIF",
    category: "media",
    badge: "Video",
    shortDesc: "Turn a short clip into an animated GIF",
    runner: "file-inspector",
    tags: ["gif", "loop", "fps", "clip"],
  },
  {
    slug: "trim-video",
    name: "Trim Video",
    category: "media",
    badge: "Video",
    shortDesc: "Cut a clip out of a video and save it locally",
    runner: "file-inspector",
    tags: ["cut", "mp4", "webm", "clip"],
  },

  // 12. SECURITY & PRIVACY
  {
    slug: "password-generator",
    name: "Password Generator",
    category: "security",
    badge: "Security",
    shortDesc: "Strong random passwords with entropy estimate",
    featured: true,
    rank: 13,
    quickAction: true,
    runner: "security-generator",
    tags: ["entropy", "crypto", "random", "symbols"],
  },
  {
    slug: "text-redactor",
    name: "Text Redactor",
    category: "security",
    badge: "Privacy",
    shortDesc: "Black out emails, phone numbers, cards and names",
    featured: true,
    runner: "text-workbench",
    tags: ["pii", "sanitize", "mask", "gdpr"],
  },
  {
    slug: "passphrase-generator",
    name: "Passphrase Generator",
    category: "security",
    badge: "Diceware",
    shortDesc: "Memorable multi-word passphrases",
    runner: "security-generator",
    tags: ["words", "diceware", "entropy"],
  },
  {
    slug: "random-string-generator",
    name: "Random String Generator",
    category: "security",
    badge: "Tokens",
    shortDesc: "Random strings from any character set",
    runner: "security-generator",
    tags: ["alphabet", "hex", "alphanumeric"],
  },
  {
    slug: "secret-key-generator",
    name: "Secret Key Generator",
    category: "security",
    badge: "256-bit",
    shortDesc: "256-bit keys as hex, Base64 or Base64URL",
    runner: "security-generator",
    tags: ["jwt", "aes", "hmac", "env"],
  },
  {
    slug: "exif-viewer",
    name: "EXIF Viewer",
    category: "security",
    badge: "Metadata",
    shortDesc: "See exactly what your photos reveal",
    runner: "image-inspector",
    tags: ["gps", "location", "device", "audit"],
  },
  {
    slug: "exif-remover",
    name: "EXIF Remover",
    category: "security",
    badge: "Strip",
    shortDesc: "Remove location and camera data from photos",
    runner: "image-inspector",
    tags: ["privacy", "gps", "clean"],
  },
  {
    slug: "token-inspector",
    name: "Token Inspector",
    category: "security",
    badge: "JWT",
    shortDesc: "Check a JWT's claims and expiry before using it",
    runner: "codec-workbench",
    tags: ["jwt", "exp", "iat", "claims"],
  },
];

export const TOOL_MAP = Object.fromEntries(TOOLS.map((t) => [t.slug, t]));
export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
);

export const QUICK_ACTION_TOOLS = TOOLS.filter((t) => t.quickAction);

export const MOST_USED_TOOLS = TOOLS.filter(
  (t) => typeof t.rank === "number",
).sort((a, b) => a.rank - b.rank);

export function getToolsByCategory(categoryId) {
  return TOOLS.filter((t) => t.category === categoryId);
}

/**
 * Local file & pasted text type detector for the Universal Dropzone.
 */
export function detectInputPayload({ file, pastedText }) {
  if (file) {
    const name = file.name.toLowerCase();
    const mime = (file.type || "").toLowerCase();

    if (name.endsWith(".svg") || mime.includes("svg")) {
      return {
        detectedType: "SVG",
        summary: `${file.name} (${formatBytes(file.size)})`,
        typeSpec: DROP_FILE_TYPES.find((d) => d.id === "svg"),
      };
    }
    if (
      mime.startsWith("image/") ||
      /\.(png|jpe?g|webp|avif|gif|bmp)$/.test(name)
    ) {
      return {
        detectedType: "Image",
        summary: `${file.name} (${formatBytes(file.size)})`,
        typeSpec: DROP_FILE_TYPES.find((d) => d.id === "image"),
      };
    }
    if (mime === "application/pdf" || name.endsWith(".pdf")) {
      return {
        detectedType: "PDF",
        summary: `${file.name} (${formatBytes(file.size)})`,
        typeSpec: DROP_FILE_TYPES.find((d) => d.id === "pdf"),
      };
    }
    if (
      name.endsWith(".csv") ||
      name.endsWith(".tsv") ||
      mime.includes("csv")
    ) {
      return {
        detectedType: "CSV",
        summary: `${file.name} (${formatBytes(file.size)})`,
        typeSpec: DROP_FILE_TYPES.find((d) => d.id === "csv"),
      };
    }
    if (
      name.endsWith(".json") ||
      name.endsWith(".geojson") ||
      mime.includes("json")
    ) {
      return {
        detectedType: "JSON",
        summary: `${file.name} (${formatBytes(file.size)})`,
        typeSpec: DROP_FILE_TYPES.find((d) => d.id === "json"),
      };
    }
    if (/\.(zip|tar|gz)$/.test(name) || mime.includes("zip")) {
      return {
        detectedType: "ZIP",
        summary: `${file.name} (${formatBytes(file.size)})`,
        typeSpec: DROP_FILE_TYPES.find((d) => d.id === "zip"),
      };
    }
    if (
      mime.startsWith("audio/") ||
      /\.(mp3|wav|ogg|flac|m4a|aac)$/.test(name)
    ) {
      return {
        detectedType: "Audio",
        summary: `${file.name} (${formatBytes(file.size)})`,
        typeSpec: DROP_FILE_TYPES.find((d) => d.id === "audio"),
      };
    }
    if (mime.startsWith("video/") || /\.(mp4|webm|mov|mkv|avi)$/.test(name)) {
      return {
        detectedType: "Video",
        summary: `${file.name} (${formatBytes(file.size)})`,
        typeSpec: DROP_FILE_TYPES.find((d) => d.id === "video"),
      };
    }
    if (/\.(woff2?|ttf|otf)$/.test(name)) {
      return {
        detectedType: "Font",
        summary: `${file.name} (${formatBytes(file.size)})`,
        typeSpec: DROP_FILE_TYPES.find((d) => d.id === "font"),
      };
    }
    return {
      detectedType: "Text",
      summary: `${file.name} (${formatBytes(file.size)})`,
      typeSpec: DROP_FILE_TYPES.find((d) => d.id === "text"),
    };
  }

  if (pastedText && pastedText.trim()) {
    const trimmed = pastedText.trim();
    if (
      (trimmed.startsWith("{") && trimmed.endsWith("}")) ||
      (trimmed.startsWith("[") && trimmed.endsWith("]"))
    ) {
      try {
        JSON.parse(trimmed);
        return {
          detectedType: "JSON",
          summary: `Pasted JSON payload (${trimmed.length} chars)`,
          typeSpec: DROP_FILE_TYPES.find((d) => d.id === "json"),
        };
      } catch {
        // Fall through to text/CSV check
      }
    }
    if (trimmed.startsWith("<svg") && trimmed.includes("</svg>")) {
      return {
        detectedType: "SVG",
        summary: `Pasted SVG markup (${trimmed.length} chars)`,
        typeSpec: DROP_FILE_TYPES.find((d) => d.id === "svg"),
      };
    }
    const lines = trimmed.split(/\r?\n/);
    if (lines.length >= 2 && lines[0].includes(",") && lines[1].includes(",")) {
      return {
        detectedType: "CSV",
        summary: `Pasted tabular rows (${lines.length} lines)`,
        typeSpec: DROP_FILE_TYPES.find((d) => d.id === "csv"),
      };
    }
    return {
      detectedType: "Text",
      summary: `Pasted text snippet (${trimmed.length} chars)`,
      typeSpec: DROP_FILE_TYPES.find((d) => d.id === "text"),
    };
  }

  return null;
}

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const idx = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );
  const val = bytes / Math.pow(1024, idx);
  return `${val >= 10 || idx === 0 ? val.toFixed(0) : val.toFixed(1)} ${units[idx]}`;
}
