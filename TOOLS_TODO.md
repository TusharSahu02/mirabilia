# Mirabilia Tools Tracker

Tracking all **100** catalog entries in `src/data/toolsCatalog.js` as they are built as dedicated, working browser-local tools and published, sorted from **easiest to hardest**.

## Development & Publish Progress Check Bar

- **Total catalog entries:** `100` (`0` dedicated & published / `100` using shared/generic or mock runners)
- **Dedicated & verified bar:** `[░░░░░░░░░░░░░░░░░░░░] 0% (0 / 100)`
- **Published live bar:** `[░░░░░░░░░░░░░░░░░░░░] 0% (0 / 100)`

## All 100 Tools Status Table (Sorted Easy → Hard)

| # | Difficulty | Tool | Slug | Category | Tags | Current Runner | Dedicated Built | Published | Notes |
|---:|---|---|---|---|---|---|---|---|---|
| 1 | Easy | Base64 Encoder | `base64-encoder` | Developer | data-url, encode, binary, utf8 | `codec-workbench` | [ ] | [ ] | Base64/URL/HTML/JWT decode |
| 2 | Easy | Base64 Decoder | `base64-decoder` | Developer | decode, atob, binary | `codec-workbench` | [ ] | [ ] | Base64/URL/HTML/JWT decode |
| 3 | Easy | URL Encoder | `url-encoder` | Developer | uri, query, params, encodeuricomponent | `codec-workbench` | [ ] | [ ] | Base64/URL/HTML/JWT decode |
| 4 | Easy | URL Decoder | `url-decoder` | Developer | uri, decode, params | `codec-workbench` | [ ] | [ ] | Base64/URL/HTML/JWT decode |
| 5 | Easy | HTML Encoder | `html-encoder` | Developer | escape, xss, entities | `codec-workbench` | [ ] | [ ] | Base64/URL/HTML/JWT decode |
| 6 | Easy | UUID Generator | `uuid-generator` | Developer | guid, uuidv4, uuidv7, random | `security-generator` | [ ] | [ ] | WebCrypto hash/UUID/password/token |
| 7 | Easy | Nano ID Generator | `nano-id-generator` | Developer | nanoid, slug, short-id | `security-generator` | [ ] | [ ] | WebCrypto hash/UUID/password/token |
| 8 | Easy | Timestamp Converter | `timestamp-converter` | Developer | epoch, iso8601, utc, unix | `unit-timestamp` | [ ] | [ ] | Epoch/ISO date & unit math |
| 9 | Easy | Text Cleaner | `text-cleaner` | Text | whitespace, normalize, dedupe, lines | `text-workbench` | [ ] | [ ] | Case/slug/word stats/dedupe/sort |
| 10 | Easy | Word Counter | `word-counter` | Text | characters, reading time, paragraphs | `text-workbench` | [ ] | [ ] | Case/slug/word stats/dedupe/sort |
| 11 | Easy | Character Counter | `character-counter` | Text | bytes, utf8, length | `text-workbench` | [ ] | [ ] | Case/slug/word stats/dedupe/sort |
| 12 | Easy | Remove Duplicate Lines | `remove-duplicate-lines` | Text | unique, list, dedupe | `text-workbench` | [ ] | [ ] | Case/slug/word stats/dedupe/sort |
| 13 | Easy | Sort Lines | `sort-lines` | Text | alphabetize, order, natural | `text-workbench` | [ ] | [ ] | Case/slug/word stats/dedupe/sort |
| 14 | Easy | Compound Interest | `compound-interest` | Utilities | savings, apr, schedule, growth | `unit-timestamp` | [ ] | [ ] | Epoch/ISO date & unit math |
| 15 | Easy | Unix Timestamp | `unix-timestamp` | Utilities | seconds, milliseconds, utc | `unit-timestamp` | [ ] | [ ] | Epoch/ISO date & unit math |
| 16 | Easy | Aspect Ratio Calculator | `aspect-ratio-calculator` | Utilities | 16:9, 4:3, resolution, pixels | `unit-timestamp` | [ ] | [ ] | Epoch/ISO date & unit math |
| 17 | Easy | Profit Margin Calculator | `profit-margin-calculator` | Business | gross margin, pricing, profit | `unit-timestamp` | [ ] | [ ] | Epoch/ISO date & unit math |
| 18 | Easy | Break-even Calculator | `break-even-calculator` | Business | fixed cost, unit economics, units | `unit-timestamp` | [ ] | [ ] | Epoch/ISO date & unit math |
| 19 | Easy | Social Character Counter | `social-character-counter` | Social | x, twitter, linkedin, instagram, seo | `text-workbench` | [ ] | [ ] | Case/slug/word stats/dedupe/sort |
| 20 | Easy | Caption Formatter | `caption-formatter` | Social | instagram, hashtags, spacing | `text-workbench` | [ ] | [ ] | Case/slug/word stats/dedupe/sort |
| 21 | Easy | Password Generator | `password-generator` | Security | entropy, crypto, random, symbols | `security-generator` | [ ] | [ ] | WebCrypto hash/UUID/password/token |
| 22 | Easy | Text Redactor | `text-redactor` | Security | pii, sanitize, mask, gdpr | `text-workbench` | [ ] | [ ] | Case/slug/word stats/dedupe/sort |
| 23 | Easy | Passphrase Generator | `passphrase-generator` | Security | words, diceware, entropy | `security-generator` | [ ] | [ ] | WebCrypto hash/UUID/password/token |
| 24 | Easy | Random String Generator | `random-string-generator` | Security | alphabet, hex, alphanumeric | `security-generator` | [ ] | [ ] | WebCrypto hash/UUID/password/token |
| 25 | Easy | Secret Key Generator | `secret-key-generator` | Security | jwt, aes, hmac, env | `security-generator` | [ ] | [ ] | WebCrypto hash/UUID/password/token |
| 26 | Easy-Med | Regex Tester | `regex-tester` | Developer | regular expression, match, groups, flags | `regex-tester` | [ ] | [ ] | Live JS RegExp match highlight |
| 27 | Easy-Med | Diff Checker | `diff-checker` | Developer | compare, merge, patch, lines | `text-workbench` | [ ] | [ ] | Case/slug/word stats/dedupe/sort |
| 28 | Easy-Med | JWT Decoder | `jwt-decoder` | Developer | token, bearer, claims, exp, hs256 | `codec-workbench` | [ ] | [ ] | Base64/URL/HTML/JWT decode |
| 29 | Easy-Med | Hash Generator | `hash-generator` | Developer | sha256, checksum, digest, hmac | `security-generator` | [ ] | [ ] | WebCrypto hash/UUID/password/token |
| 30 | Easy-Med | SQL Formatter | `sql-formatter` | Developer | postgres, mysql, sqlite, query | `json-formatter` | [ ] | [ ] | JSON parse/format/minify/sort |
| 31 | Easy-Med | YAML / JSON Converter | `yaml-json` | Developer | kubernetes, docker, config | `json-formatter` | [ ] | [ ] | JSON parse/format/minify/sort |
| 32 | Easy-Med | Markdown Editor | `markdown-editor` | Text | md, gfm, preview, write | `text-workbench` | [ ] | [ ] | Case/slug/word stats/dedupe/sort |
| 33 | Easy-Med | LaTeX Editor | `latex-editor` | Text | math, tex, academic, pdf | `text-workbench` | [ ] | [ ] | Case/slug/word stats/dedupe/sort |
| 34 | Easy-Med | Text Analyzer | `text-analyzer` | Text | density, syllables, readability | `text-workbench` | [ ] | [ ] | Case/slug/word stats/dedupe/sort |
| 35 | Easy-Med | Extract URLs | `extract-urls` | Text | links, http, scrape | `text-workbench` | [ ] | [ ] | Case/slug/word stats/dedupe/sort |
| 36 | Easy-Med | Extract Emails | `extract-emails` | Text | contacts, addresses, parse | `text-workbench` | [ ] | [ ] | Case/slug/word stats/dedupe/sort |
| 37 | Easy-Med | Color Picker | `color-picker` | Design | oklch, hex, rgb, hsl, eyedropper | `color-studio` | [ ] | [ ] | HEX/RGB/HSL conversion & contrast |
| 38 | Easy-Med | Gradient Generator | `gradient-generator` | Design | css, linear, radial, conic, stops | `color-studio` | [ ] | [ ] | HEX/RGB/HSL conversion & contrast |
| 39 | Easy-Med | Palette Generator | `palette-generator` | Design | shades, tints, tokens, scale | `color-studio` | [ ] | [ ] | HEX/RGB/HSL conversion & contrast |
| 40 | Easy-Med | Shadow Generator | `shadow-generator` | Design | elevation, offset, box-shadow | `color-studio` | [ ] | [ ] | HEX/RGB/HSL conversion & contrast |
| 41 | Easy-Med | Contrast Checker | `contrast-checker` | Design | a11y, aa, aaa, accessibility | `color-studio` | [ ] | [ ] | HEX/RGB/HSL conversion & contrast |
| 42 | Easy-Med | Type Scale | `type-scale` | Design | rem, clamp, ratio, typography | `color-studio` | [ ] | [ ] | HEX/RGB/HSL conversion & contrast |
| 43 | Easy-Med | Font Pairing | `font-pairing` | Design | serif, sans, mono, specimen | `color-studio` | [ ] | [ ] | HEX/RGB/HSL conversion & contrast |
| 44 | Easy-Med | Scientific Calculator Pro | `scientific-calculator` | Utilities | math, trig, log, factorial, ncr | `unit-timestamp` | [ ] | [ ] | Epoch/ISO date & unit math |
| 45 | Easy-Med | Unit Converter | `unit-converter` | Utilities | metric, imperial, bytes, temperature | `unit-timestamp` | [ ] | [ ] | Epoch/ISO date & unit math |
| 46 | Easy-Med | QR Code Generator | `qr-code-generator` | Utilities | qr, wifi, vcard, svg, png | `qr-generator` | [ ] | [ ] | Mock FNV-1a grid (not a real QR encoder) |
| 47 | Easy-Med | Invoice Generator | `invoice-generator` | Business | billing, pdf, tax, freelance, client | `unit-timestamp` | [ ] | [ ] | Epoch/ISO date & unit math |
| 48 | Easy-Med | Receipt Generator | `receipt-generator` | Business | pos, payment, print, pdf | `unit-timestamp` | [ ] | [ ] | Epoch/ISO date & unit math |
| 49 | Easy-Med | Simple Bill Generator | `simple-bill-generator` | Business | bill, quote, estimate | `unit-timestamp` | [ ] | [ ] | Epoch/ISO date & unit math |
| 50 | Easy-Med | Expense Report | `expense-report` | Business | reimbursement, travel, ledger | `unit-timestamp` | [ ] | [ ] | Epoch/ISO date & unit math |
| 51 | Easy-Med | Token Inspector | `token-inspector` | Security | jwt, exp, iat, claims | `codec-workbench` | [ ] | [ ] | Base64/URL/HTML/JWT decode |
| 52 | Medium | Photo Editor | `photo-editor` | Images | crop, filters, brightness, contrast, layers, png, jpg | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 53 | Medium | Screenshot Studio | `screenshot-studio` | Images | mockup, frame, shadow, presentation, png | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 54 | Medium | Image Compressor | `image-compressor` | Images | shrink, optimize, webp, jpeg, size, quality | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 55 | Medium | Image Converter | `image-converter` | Images | png, webp, avif, jpg, svg, format | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 56 | Medium | Image Resizer | `image-resizer` | Images | dimensions, scale, width, height, aspect | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 57 | Medium | Image Cropper | `image-cropper` | Images | trim, 16:9, 1:1, 4:5, cut | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 58 | Medium | Image Rotator | `image-rotator` | Images | flip, mirror, 90deg, orientation | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 59 | Medium | Image Metadata | `image-metadata` | Images | exif, gps, camera, lens, iso | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 60 | Medium | Remove Metadata | `remove-metadata` | Images | strip, clean, gps, privacy, exif | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 61 | Medium | Image Optimizer | `image-optimizer` | Images | webp, lighthouse, performance, compress | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 62 | Medium | Batch Resize | `batch-resize` | Images | bulk, multiple, dimensions, zip | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 63 | Medium | File Inspector | `file-inspector` | Files | hex, magic bytes, mime, size | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 64 | Medium | Batch Image Processor | `batch-image-processor` | Files | bulk, zip, webp, resize | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 65 | Medium | File Type Detector | `file-type-detector` | Files | header, signature, extension | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 66 | Medium | Social Image Maker | `social-image-maker` | Social | 1:1, 9:16, 16:9, banner, og | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 67 | Medium | Social Image Resizer | `social-image-resizer` | Social | 1080x1080, 1200x630, crop | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 68 | Medium | Open Graph Image (1200x630) | `open-graph-image` | Social | meta, twitter card, preview | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 69 | Medium | Profile Picture Maker | `profile-picture-maker` | Social | avatar, circle, headshot | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 70 | Medium | EXIF Viewer | `exif-viewer` | Security | gps, location, device, audit | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 71 | Medium | EXIF Remover | `exif-remover` | Security | privacy, gps, clean | `image-inspector` | [ ] | [ ] | Image dims/EXIF-file inspect & WebP export |
| 72 | Med-Hard | ZIP Extractor | `zip-extractor` | Files | unzip, archive, extract, browse | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 73 | Med-Hard | ZIP Creator | `zip-creator` | Files | compress, archive, bundle | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 74 | Med-Hard | Audio Inspector | `audio-inspector` | Media | wav, mp3, sample rate, bitrate, waveform | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 75 | Med-Hard | Video Frame Extractor | `video-frame-extractor` | Media | frames, png, thumbnail, mp4 | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 76 | Med-Hard | Waveform Viewer | `waveform-viewer` | Media | peaks, png, svg, podcast | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 77 | Hard | PDF Editor | `pdf-editor` | PDF | sign, annotate, fill, redact, form | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 78 | Hard | PDF Studio | `pdf-studio` | PDF | pages, watermark, reorder, workspace | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 79 | Hard | Compress PDF | `compress-pdf` | PDF | shrink, email, size, optimize | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 80 | Hard | Merge PDF | `merge-pdf` | PDF | combine, join, bind, append | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 81 | Hard | Split PDF | `split-pdf` | PDF | separate, divide, ranges, pages | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 82 | Hard | Unlock PDF | `unlock-pdf` | PDF | decrypt, password, permissions | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 83 | Hard | Images to PDF | `images-to-pdf` | PDF | jpg, png, scan, document | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 84 | Hard | PDF Viewer | `pdf-viewer` | PDF | read, inspect, search | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 85 | Hard | Extract Pages | `extract-pages` | PDF | select, export, subset | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 86 | Hard | Delete Pages | `delete-pages` | PDF | remove, trim, clean | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 87 | Hard | Reorder Pages | `reorder-pages` | PDF | sort, arrange, sequence | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 88 | Hard | Rotate Pages | `rotate-pages` | PDF | landscape, portrait, orientation | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 89 | Hard | CSV Studio | `csv-studio` | Data | table, spreadsheet, tsv, columns, filter | `json-formatter` | [ ] | [ ] | JSON parse/format/minify/sort |
| 90 | Hard | JSON Studio | `json-studio` | Data | tree, schema, validate, prettify, minify | `json-formatter` | [ ] | [ ] | JSON parse/format/minify/sort |
| 91 | Hard | JSON Formatter | `json-formatter` | Data | format, lint, indent, parse | `json-formatter` | [ ] | [ ] | JSON parse/format/minify/sort |
| 92 | Hard | CSV Analyzer | `csv-analyzer` | Data | stats, nulls, types, summary | `json-formatter` | [ ] | [ ] | JSON parse/format/minify/sort |
| 93 | Hard | CSV Cleaner | `csv-cleaner` | Data | whitespace, dedupe, normalize | `json-formatter` | [ ] | [ ] | JSON parse/format/minify/sort |
| 94 | Hard | CSV Charts | `csv-charts` | Data | plot, graph, visualize, svg | `json-formatter` | [ ] | [ ] | JSON parse/format/minify/sort |
| 95 | Hard | Duplicate Row Finder | `duplicate-row-finder` | Data | unique, deduplicate, rows | `json-formatter` | [ ] | [ ] | JSON parse/format/minify/sort |
| 96 | Hard | Missing Value Analyzer | `missing-value-analyzer` | Data | null, empty, completeness | `json-formatter` | [ ] | [ ] | JSON parse/format/minify/sort |
| 97 | Hard | Column Splitter | `column-splitter` | Data | delimiter, parse, columns | `json-formatter` | [ ] | [ ] | JSON parse/format/minify/sort |
| 98 | Hard | Audio Trimmer | `audio-trimmer` | Media | cut, clip, wav, fade | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 99 | Hard | Video to GIF | `video-to-gif` | Media | gif, loop, fps, clip | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
| 100 | Hard | Trim Video | `trim-video` | Media | cut, mp4, webm, clip | `file-inspector` | [ ] | [ ] | Local file byte/MIME/text preview |
