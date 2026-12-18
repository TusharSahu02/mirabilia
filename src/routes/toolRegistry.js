/**
 * Central registry that maps a tool slug to its page component.
 * Slugs must match `slug` entries in src/data/toolsCatalog.js.
 * ToolWorkbenchPage reads `useParams().slug` and looks up the component.
 */

import Base64Page from "../pages/Base64Page";
import CharacterCounterPage from "../pages/CharacterCounterPage";
import HtmlEncoderPage from "../pages/HtmlEncoderPage";
import NanoIdPage from "../pages/NanoIdPage";
import RemoveDuplicateLinesPage from "../pages/RemoveDuplicateLinesPage";
import SortLinesPage from "../pages/SortLinesPage";
import TextCleanerPage from "../pages/TextCleanerPage";
import TimestampConverterPage from "../pages/TimestampConverterPage";
import UrlPage from "../pages/UrlPage";
import UuidGeneratorPage from "../pages/UuidGeneratorPage";
import WordCounterPage from "../pages/WordCounterPage";

export const TOOL_REGISTRY = {
  base64: Base64Page,
  url: UrlPage,
  "html-encoder": HtmlEncoderPage,
  "uuid-generator": UuidGeneratorPage,
  "nano-id-generator": NanoIdPage,
  "timestamp-converter": TimestampConverterPage,
  "text-cleaner": TextCleanerPage,
  "word-counter": WordCounterPage,
  "character-counter": CharacterCounterPage,
  "remove-duplicate-lines": RemoveDuplicateLinesPage,
  "sort-lines": SortLinesPage,
};
