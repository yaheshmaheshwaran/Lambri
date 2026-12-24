# Third-party notices

Lambri is proprietary software (see [LICENSE](LICENSE)). It is built with the open-source components below,
which remain under their own licences. Every component's full licence text is shown in the app: **Settings →
About → Open-source licences**. That list is generated from the packages Lambri actually ships, so it is always
complete.

## Inside the app

| Component | Licence | Used for |
|---|---|---|
| Flutter framework and engine (incl. the Dart runtime and the engine's bundled libraries, such as Skia and ICU) | BSD-3-Clause, plus each bundled library's own licence | The app's interface and runtime |
| `http`, `http_parser`, `async`, `typed_data`, `web` | BSD-3-Clause | Talking to AI services |
| `crypto` | BSD-3-Clause | Signing in to Lambri AI and signing its requests |
| `markdown`, `flutter_markdown_plus` | BSD-3-Clause | Showing formatted answers |
| `re_highlight` | MIT | Colouring code in answers |
| `cupertino_icons` | MIT | Icons |
| `sqlite3` (Dart package; it loads macOS's own SQLite library, which is part of macOS and not shipped with Lambri) | MIT | The tutor's database on this Mac |
| `ffi` | BSD-3-Clause | Calling the SQLite library |
| FSRS scheduler (py-fsrs 6.3 by Open Spaced Repetition, ported to Dart in `lib/core/tutor/learner/fsrs.dart`) | MIT | When the tutor brings a topic back for review |
| `material_color_utilities` | Apache-2.0 | Colour calculations |
| `characters`, `collection`, `meta`, `path`, `source_span`, `string_scanner`, `term_glyph`, `vector_math`, `args` | BSD-3-Clause | Supporting libraries |

## Downloaded only when you ask

These aren't part of Lambri. They are downloaded from their publishers only when you click **Install** in
Settings → AI Provider, and they're used under their owners' terms:

| Component | Licence | Publisher |
|---|---|---|
| Ollama engine | MIT | Ollama (github.com/ollama/ollama) |
| AI models (e.g. Qwen) | The model's own licence (Qwen: Apache-2.0) | The model's publisher, via Ollama's library |
| Gemma 4 (E4B, E2B) and EmbeddingGemma | Gemma Terms of Use and Prohibited Use Policy (ai.google.dev/gemma/terms) | Google, via Ollama's library |

## Lambri's own content

The tutor's topic pack (`assets/tutor/cs_pack/`: topic notes, key points, wrong ideas and their
checks, review questions, practice problems with their tests and solutions) was written for Lambri
and is part of Lambri, under Lambri's licence. Apple frameworks Lambri uses on this Mac (Vision for
text in pictures, Speech for dictation, PDFKit, UserNotifications) are part of macOS and not shipped
with Lambri.

## Services you choose

AI providers (Google Gemini, OpenAI, Anthropic, or a server you set up) and web search services (Ollama Web
Search, Tavily) are used under their own terms and privacy policies, with your own account and key.
