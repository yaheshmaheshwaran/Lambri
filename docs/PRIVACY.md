# Privacy

Lambri is designed so that **you always know what the AI sees and where it goes.**

## What stays on your Mac, always

- **API keys.** They are stored in the macOS Keychain. They are never written to settings files and never shown in logs or error messages (keys are replaced with `***`). A key only goes to an internet server over `https://`: Lambri refuses to send it over plain `http://`, where others on the network could read it (`http://` still works for a server on this Mac or your local network). A key belongs to the server it was saved for: if you change the address, Lambri asks for that server's own key instead of sending the old one.
- **Settings**, in `~/Library/Application Support/Lambri/settings.json`.
- **AI usage counts** (the usage bars), in `~/Library/Application Support/Lambri/usage.json`: per provider and model, today's token and request counts and the known limits. No questions, answers or keys. When you use an OpenRouter free model, Lambri asks OpenRouter for today's free-model request count (at most every 5 minutes), sending only your API key, as every request does.
- **Your chats, only when you choose to save them.** See [Saved chats and learning](#saved-chats-and-learning) below. Otherwise a chat is kept in memory only, and **New chat** or quitting erases it.
- **Read aloud.** Answers are spoken by the voice built into macOS, on your Mac. Nothing is sent anywhere. After a spoken question (Talk to Lambri), the start of the answer is read aloud by itself. With the default voice (Aman), each sentence is made into a short sound file in Lambri's temporary folder, played, and deleted at once.
- **Everything, when you use Local AI (Ollama).** Questions, context and answers are processed on your Mac and never leave it.
- **Only your account can read Lambri's files.** Settings, usage counts, agent reports and screenshots, learned guides and logs are private to your macOS account (other accounts on the same Mac can't open them).

## Saved chats and learning

Lambri can keep your chats and what you have learned, **only on this Mac**, in `~/Library/Application Support/Lambri/tutor/learning.db` (readable only by your macOS account). Nothing here is synced or uploaded.

- **When chats are saved.** New installs: from the welcome screen, which says so. If you used Lambri before chats could be saved, Lambri asks you once ("Save your chats on this Mac…?") and saves nothing until you answer. Turn it off any time in **Settings → Learning**.
- **What is saved.** Your questions and Lambri's answers as text, with numbers, codes, tokens, card numbers, Aadhaar, PAN and UPI ids and your **My Info** values removed first (for example `[My Info: Phone]`). Attachments are never saved: only what kind they were ("selected text, screenshot"). Quiz and question cards are saved with your answers.
- **Private chats** (⋯ → **Private Chat**) are never saved and teach the learning memory nothing. A private chat ends with **New Chat**.
- **How long.** Saved chats are deleted after 1 year by default; choose 30 days, 90 days, 1 year or never in **Settings → Learning**. Deleted chats are overwritten in the file, not just hidden.
- **Learning memory** (on by default, **Settings → Learning**). For each programming topic: a level (New, Learning, Practised, Mastered), your quiz, review and practice results, how many hints you needed, what you said you know, the explanation level you chose, when it is next due for review, which of Lambri's listed wrong ideas you showed (by name in Lambri's notes, e.g. `binary_search.loop_condition`), and your goal and its date. Only topic names, those names and numbers are kept, never your words or the AI's. Deleting chats keeps what you learned; **Delete Learning Data** removes all of it.
- **Explain it back.** What you write in an explain-it-back card is sent to the AI you chose (online if you chose an online provider), with the topic's key points, to mark each point. Only the marks and counts go into the learning memory; your words stay in the saved chat (if chats are saved), like any message.
- **Interview.** Your clarifying questions, your approach, your answers and your code go to the AI you chose (online if that is an online provider), so it can play the interviewer; the code itself runs and is checked on this Mac. The result counts in the learning memory like a practice problem.
- **Review reminder** (off by default). Turned on, macOS asks once whether Lambri may show notifications. The reminder is made on this Mac (no server, no push service) and says only how many topics are due. Turn it off in Settings → Learning, or in System Settings → Notifications.
- **Spotting wrong ideas.** In Learning mode with **Local AI on this Mac**, after an answer about a programming topic, the question you typed is sent once more to that same local model, with the topic's list of known wrong ideas, to ask whether your words show one. Nothing extra is sent to an online provider: with an online AI this check doesn't run. Only the wrong idea's name is kept.
- **What the AI is told.** The topic and the explanation level go with each answer, to any AI. Your results in a topic ("2 of 3 quiz answers right") are told **only to Local AI on this Mac**, never to an online provider.
- **Deleting.** **Settings → Learning**: delete all chats, all learning data, or everything at once (the file is deleted and a new, empty one started). Time Machine backups may still hold older copies of the file until they expire; anyone who signs in to your macOS account can open your saved chats and study pages.
- **A damaged file** is moved aside (as `learning.db.corrupt-<time>`) and a new one is started; Lambri tells you once.
- **Dictation** (🎤) **and Talk to Lambri** (⌥⇧T). The microphone is used only after you tap 🎤 or press the Talk to Lambri shortcut, or while an AI Agent question is read aloud and waits for your answer (below). For 🎤 it stays on until you stop (tap again, stay quiet for about two seconds after talking, a minute passes, you send, or the panel hides). Talk to Lambri is a conversation: the microphone is on for the whole conversation, including while Lambri thinks and speaks, so you can interrupt it. The Mac's own echo removal (on this Mac) takes Lambri's voice out of what the microphone hears, so it doesn't hear itself. The microphone is off while a web task or a guide you started by voice works by itself, until it needs you or you press the shortcut. It stays on even if you close the voice window, until the conversation ends (or you press the window's mute button, which turns it off until you press it again) (you press the shortcut while Lambri listens or thinks, say "stop" or "bye", or stay quiet for 20 seconds; a single turn listens for at most three minutes). While the microphone is on, other apps' sound may be turned down a little by macOS, and AirPods switch to their call mode, which sounds a little flatter. macOS shows its microphone indicator, and the voice window and the floating robot (a hand at its ear, mint eyes) show it, whenever it listens. Lambri measures only how loud the sound is, to tell when you have stopped talking. A spoken question is sent like a typed one, with a short note telling the AI it was spoken. Speech is recognized by Apple's on-device model on this Mac, with on-device recognition required: your voice is never sent to Apple's servers or anywhere else, and if your language has no on-device model, dictation doesn't run. Lambri keeps no recording. With 🎤 only the text lands in the box, and it is sent only when you send your question; in a conversation the words show in the voice window's captions (or the cloud above the robot) and go to the AI as your question, saved in the chat like a typed one. What you say in a conversation is sorted on this Mac by plain rules (a question, a task, a guide or a command), with no AI call. Words that start a web task are given to the AI Agent as its task, as if typed. Codes, passwords and card details are never taken by voice: said aloud while a task waits, they are refused and not sent anywhere. A step that spends money is approved by voice only with the exact words ("yes, buy it", "yes, place the order", "yes, book it" or "yes, pay") said within 30 seconds of hearing it read back, or with ⌘↵; payment itself is always yours, in Safari.
- **AI Agent questions read aloud.** With Settings → General → Voice → **Read Agent questions aloud** on (the default), when an AI Agent task (typed or spoken) asks you something on the robot's card, Lambri reads it aloud and **turns the microphone on by itself** to hear your answer, for at most 30 seconds, then turns it off; the card still waits. It doesn't do this while you're typing in Lambri or while the Mac is locked. The same rules apply as in a conversation: recognized on this Mac only, codes and passwords refused, and words that aren't an answer are not sent anywhere (not even to the chat). macOS's microphone indicator and the robot's green ring show when it listens. Turn the setting off and the microphone is never used without 🎤 or the shortcut.
- **Echo removal.** Once a conversation has used the Mac's echo removal, it stays enabled in Lambri's audio until Lambri quits (the microphone itself is off between conversations). This keeps the microphone reliable; it doesn't record anything.
- **Voice log.** `~/Library/Application Support/Lambri/logs/voice.log` records events and timings of the voice system (for example "mic repaired (device change)", "heard 5 words", "listening→sending", and how sure the speech engine was of a turn's words as a number, with the kind of microphone: built-in, Bluetooth or USB, never its name), to find a problem afterwards. It never contains what you or Lambri said, nor any sound. It stays on this Mac, is kept under 1 MB (one older copy), and lines older than 7 days are deleted when Lambri starts.
- **Text from pictures.** Reading text in a picture (Code Lab's picture button, **Read Text** in the chat, scanned pages in your library) uses Apple's Vision on this Mac; the picture is never sent anywhere for it. A screen capture asks for macOS Screen Recording permission, as screenshots in the chat do. Once you check the text and attach it (or press **Check My Work**), it goes to the AI you chose like any text you send; the picture itself doesn't.
- **Your library** (**Library** in the full window). Files you add are read **on this Mac** (PDFs with macOS's PDFKit; Word, RTF and web pages with macOS's own `textutil`). Their text is kept in the same file, split into passages with page numbers; the file itself is never copied or changed. Removing a file from the library removes its text. **Smart search** (optional) asks the embedding model in **Local AI on this Mac** for a search vector per passage; it is never sent to an online service. Scanned pages (pictures of text) are not read yet.
- **What the AI gets from your library.** For a question, up to four passages that clearly relate to it, plus Lambri's own notes on the topic, are added to the question as numbered sources. With an online AI, those passages go to that provider with the question. The source chips show exactly which ones were sent.
- **Ask a stronger AI.** With Local AI chosen and an online provider set up, a button under an answer asks that provider once. It always asks first ("Send this question and the chat so far to Groq (online)?"), and your results in a topic go along only if you turned on **Share my results with online AIs** (Settings → Learning, off by default).

## Code Lab (running code)

- **Only when you press Run.** Code in an answer never runs by itself.
- **On this Mac, in a locked box.** Python, C, C++ and Java run with the compilers already on your Mac, inside macOS's sandbox: no internet, no reading your files (only a fresh folder that is deleted afterwards), no clipboard, screen, other apps or Lambri's own permissions, and the program can't start other programs. Time, memory, output and file size are limited.
- **Trace** runs your Python the same way, in the same locked box on this Mac; the trace is never sent anywhere.
- **Debug** sends your code, its input and what happened when it ran to the AI you chose (with an online AI, to that provider), like any question. For a practice problem it also sends the problem and the smallest failing test.
- **Practice problems** run and are checked on this Mac only. Your drafts stay in memory until Lambri quits. With learning memory on, a solved problem (or a first failed try) is saved as a topic result, never your code.
- **Installing tools.** If Python or a C compiler is missing, **Install** opens Apple's own installer for its free developer tools (it may ask for your password). Lambri doesn't download compilers itself.

## Shared Macs (several accounts)

On a Mac with several accounts (a school lab, a family Mac), every account shares the same network ports. Before a question goes to an AI server "on this Mac" (Local AI, LM Studio…), Lambri checks that the server is run by **your** account. If another account's server answers at that address, nothing is sent to it: you see "Another account on this Mac runs this AI — use your own.", and **Settings → AI Provider → Use My Own** starts Lambri's own engine on a free port that only your questions go to.

## Downloads for Local AI (only when you click Install)

Lambri never downloads anything by itself. When you click **Install** in **Settings → AI Provider**:

- the first time only, Lambri downloads the AI engine (Ollama, 167 MB) from Ollama's official GitHub release, checks its SHA-256 fingerprint and code signature, and keeps it in `~/Library/Application Support/Lambri/engine`;
- the engine downloads the model you chose from Ollama's model library into `~/.ollama/models`.

These downloads contain no information about you or your questions. **Remove** deletes a model again. Lambri starts the engine when it opens and stops it when you quit; an Ollama you run yourself is never stopped.

## What is sent to an online provider

Only when **an online provider is selected** and **you press Send** (or run a study action):

- your question;
- the earlier messages of the current chat, so follow-up questions make sense;
- the context chips shown above the input box (selected text, clipboard, screenshot);
- the name of the app the material came from (for example "Preview"). You can turn this off in **Settings → Privacy**.

The panel always shows where your question will go, for example **"Stays on this Mac"** or **"Sent to Lambri AI (online)"**. Each provider handles your data according to its own privacy policy. Online providers are for people aged 18 or older under their own terms.

**Providers removed in Beta 1.** Google Gemini, OpenAI and Anthropic Claude are no longer separate choices. If you had saved a key for one of them, Lambri deleted it from your Keychain the first time Beta 1 opened, and nothing more is sent to those services unless you set one up yourself as **Custom**.

**Images in answers are never loaded by themselves.** An image the AI writes into an answer shows as a link ("🖼 Diagram (example.com)") that opens in your browser only when you click it, so an answer can't quietly send anything to another server.

## Lambri AI (only if you sign in)

Some builds of Lambri include **Lambri AI**, a free online AI you use by signing in with Google.

- **Your age.** Online AIs are for people aged 18 or older. Before you first sign in or use an online server with Custom, Lambri asks "How old are you?": **Under 18** or **18 or older**, never a birth date. The answer is kept in Lambri's settings on this Mac. Signing in tells Lambri's server "18 or older"; the server checks that and doesn't keep it. Under 18, nothing can be sent to an online AI, and Local AI works in full. Change a wrong answer in **Settings → AI Provider → Your age**; choosing Under 18 there also deletes your Lambri AI account (without a connection, it signs you out, and the account is deleted after 90 days).
- **Signing in** happens in your own browser, at Google. Lambri never sees your Google password. Google tells Lambri's server an ID, your name and your email address, nothing else. The name is passed on to Lambri on your Mac and not kept on the server. Lambri puts the name and the email into the first boxes of the setup, and they are saved to My Info only if you click **Continue** there.
- **What you send** is the same as for any online provider (above). It goes to Lambri's server, which passes it to the AI at Cloudflare. Lambri's server never stores or logs your questions, pictures or answers. Cloudflare handles them under its own terms.
- **What the server keeps:** a scrambled form of your Google ID (it can't be turned back without the server's secret), **your email address**, your plan and daily limit, whether your account is blocked, a scrambled form of each Mac you signed in on, when you signed in and were last active, and how much you used each day. It also keeps a record of what you did, for 90 days: signed in or out, which part of Lambri asked (Chat, AI Agent, AI Guide or Practice), which model answered, how much it used, how long it took and whether it finished or was refused. Never your name, your questions, pictures or answers. Your email is kept so Lambri's owner can find your account when you write in, block an account that is misused, and handle a request to delete your data. This record is stored with Supabase, in Mumbai (India), where only Lambri's server and its owner can read it; Supabase handles it under its own terms. Daily amounts are kept for 400 days, then deleted.
- **What its log shows:** what happened (such as "answer"), the first 8 characters of that scrambled ID, the model, the amount used and a result code.
- **On this Mac:** your email (to show it in Settings) and the sign-in are kept in the macOS Keychain, and work only on this Mac.
- **Leaving:** **Settings → AI Provider → Sign Out**, or **Delete…** to remove your account from the server: your email, Macs, daily amounts and activity record are deleted with it. After deleting, only today's used amount stays until 00:00 UTC, so a new account doesn't get a new limit, and the owner's own list of changes keeps the scrambled ID and the date it was deleted (for 2 years, no email). An account not used for 90 days is deleted by itself.

## Checking for updates

Builds published with an update feed check for a newer version once a day (Settings → General → **Check for updates**, on by default; you can turn it off, and **Settings → About → Check Now** checks once). Lambri downloads a small file listing the newest version number from the download site, over `https://`. **Nothing about you is sent**: no questions, settings, keys or IDs, only the request itself (like opening a web page, it shows the site your internet address and the time). Lambri never downloads or installs an update by itself: it shows a **Download** button that opens the download page.

## What is sent when you search the web

**Search the web** (the globe next to the question box) is off until you turn it on, and it turns off again when Lambri restarts. When it is on:

- **only the search words** go to the search service you chose in **Settings → Web Search** (Ollama Web Search or Tavily). For a follow-up question, the AI you use first turns it into a standalone search (with Local AI, on your Mac). When you send attached text without typing a question, its first sentence (at most 120 characters) is used as the search words;
- when a result's text is too short, Lambri asks the same service for the text of that page (only its address is sent);
- the rest of your attachments, screenshots, the conversation and the app name are **never** sent to the search service.

The words searched for are shown above the answer ("Searched: …"), and the line under the question box says when search is on. The search service's key is stored in the macOS Keychain. Each service handles searches according to its own privacy policy.

## My Info (autofill)

- **Where it's kept.** Your saved details (name, contact, address, college…) are stored encrypted in the macOS **Keychain**, like Apple Passwords. They are never written to a settings file, never synced and never logged. This includes the details you type in the setup after the welcome screen: they don't go to Lambri's server, also when you are signed in.
- **Viewing needs Touch ID** or your Mac password. The list locks again when you leave **Settings → My Info**, and after 5 minutes.
- **Automatic suggestions** (on by default, Settings → My Info). When you click or tab into a text field, Lambri is told by macOS which field it is and reads its **label**. To tell your click from a page moving the cursor by itself, it notes *when* you last clicked, or pressed a key in a browser, for a few seconds and in memory only, never which key. If the field is empty and matches something you saved, the fill menu opens. Nothing is filled until you choose an item, and filling a whole form shows a preview first. Lambri never reads what you type, never watches its own windows, and does nothing in password fields or apps on your exclusion list.
- **Filling.** When you press the autofill shortcut in a field, Lambri reads that field's **label** (and the labels of the other fields on the page) through Accessibility, to know what it asks for. It never reads what's typed in fields, it never fills password fields, and it does nothing in apps on your exclusion list.
- **The AI only sees My Info when you attach it** (Attach → My Info, or **Fill In My Details** under an answer). It then appears as a chip on your question. With an online AI, those details are sent to that provider with that question.
- **Spotting details in chat.** After an answer, Lambri checks the question you typed for details about you (for example "my roll number is…"). This uses the **local** AI on your Mac, or built-in rules when it isn't running, never an online AI. Nothing is saved until you click **Save**. Details you type into the step-by-step card under an answer go straight to My Info: they are never added to the chat or sent to the AI.

## AI Agent

- **Where it works.** In your real Safari, in a **new window Lambri opens for each task**, and only on the websites you list for that task (going anywhere else needs your OK). Lambri addresses that window by its id and never works in your other windows or tabs. The one exception is yours to click: **Page in Safari** (or Chrome, Brave, Edge, Arc) on the Agent screen reads only the **address** of the page in front, cut down to its site (for example `www.amazon.in`) — never the page itself, its path or your other tabs — and nothing is read until you click it. Because it's your Safari, the sites see your normal sign-ins; Lambri never reads your Safari passwords, cookies or history.
- **The Safari setting it needs.** "Allow JavaScript from Apple Events" (Safari → Settings → Developer) lets apps you have allowed in **System Settings → Privacy & Security → Automation** run scripts in Safari. Only apps you approve there can use it, and you can turn it off at any time (the agent then asks you to set it up again).
- **What the AI sees.** While a task runs, a compact description of the current page (visible buttons and fields, headings, prices, messages) goes to the AI you chose: it stays on your Mac with Local AI, or goes to that provider when it is online. The values of password, one-time-code and card fields are never read, and cookies and site storage are never read.
- **My Info.** Only when you turn on **Use My Info** for a task. The AI sees only the names of your details (like "email"); Lambri types the values itself. Addresses that contain your details are never opened.
- **What it never does.** Type passwords, one-time codes or card details, or ask you for them (that step becomes yours, in Safari); solve or get around CAPTCHAs, queues or sign-in checks; act on payment, banking or no-automation sites (such as IRCTC); open this Mac, your local network or files (if a page goes there, Lambri goes back); download or upload files; open links to other apps (mail, phone); answer a site's dialogs. Anything that books, pays, submits, sends or deletes waits for your approval, in Lambri or on the card beside the robot, and is checked again just before it runs.
- **Where it is.** Lambri checks which site the agent's window is on by asking Safari, never by trusting what the page says about itself.
- **Reports.** Each step is recorded on this Mac (`~/Library/Application Support/Lambri/agent/`). If Lambri has Screen Recording permission, a final screenshot of the agent's window only is kept (found by its title and its place on screen), with password, code and card fields blurred, also inside frames. Passwords, codes, card numbers, Aadhaar, PAN and UPI ids, your My Info details and the sign-in details you pick, cookies and tokens are never recorded, and web addresses are saved without their query part. Reports are deleted after 30 days, or straight away with **Delete All**.
- **Website rules.** Some websites don't allow automated use. Lambri works at a gentle pace and never tries to get around a site's checks. Check a site's terms before using the agent there.
- **Limits of control from outside Safari.** Requests a page makes by itself are Safari's normal browsing and can't be filtered by Lambri; the agent's script runs inside the page (so a hostile page can see it), which is why every committing step is re-checked just before it runs and needs your approval.

## AI Guide

- **What the AI sees.** To plan each step, and when the screen doesn't match the plan, Lambri sends the guided app's front window to the AI you chose: a list of its buttons, labels and field values (read through Accessibility) and, with Screen Recording permission, a picture of that window. With Local AI it stays on your Mac; with an online AI it goes to that provider. The first time an online AI would see your screen, Lambri says so and waits for **Got It**.
- **What it never sees.** Password fields, and apps on your exclusion list (**Settings → Privacy**): for those only the app's name is known.
- **What it does itself.** It points; you click. Lambri opens the app or the System Settings page a step needs, and **Skip Step** presses the button it points at, except on steps that delete, pay, send, allow, install or turn something off, which are always yours.
- Guides that worked are remembered on this Mac (`~/Library/Application Support/Lambri/guide/`): the question, the steps and when the latest ones finished, no screenshots or screen text.

## How context is captured

| Context | When it's read | Can you turn it off? |
|---|---|---|
| Selected text | When you open the assistant, and when you press <kbd>⌥⇧E</kbd> or choose **+ → Selected Text** in the composer | Yes: **Attach selected text when the assistant opens**. Even when on, the text is only a removable chip until you press Send. |
| Clipboard | Only when you choose **+ → Clipboard** or press <kbd>⌘⇧V</kbd>. Something a password manager copied (marked "concealed") is never read. | – (never automatic) |
| Screenshot | Only when you choose **+ → Screen Region…** and drag out a region with the macOS crosshair | – (never automatic) |

- Nothing is ever captured in the background, on a timer, or from the whole screen.
- **Password fields are never read** in any app.
- Apps on the **exclusion list** are never read. By default it includes 1Password, Bitwarden, LastPass, Dashlane, Keychain Access and Passwords, and you can edit it in **Settings → Privacy**.
- Chips marked **Auto** were captured when the assistant opened. Chips without the mark were added by you. Click **×** on a chip to remove it before sending.
- The optional **copy fallback** (off by default) briefly simulates ⌘C in apps that don't share their selection, then restores your clipboard exactly as it was.

## macOS permissions

| Permission | Used for | Without it |
|---|---|---|
| Accessibility | Reading the selected text in other apps | Everything else works; use the clipboard instead |
| Screen Recording | Capturing a region you select | Screenshots are unavailable |

Lambri is not sandboxed, because the App Sandbox does not allow reading other apps' selections. That is also why it is distributed outside the Mac App Store.

## Questions and requests about your data

- **Delete your Lambri AI account and everything the server kept**: **Settings → AI Provider → Delete…**, in the app.
  No account anywhere else is needed.
- **Anything else** (a question, a correction, a request about your data): open an issue at
  <https://github.com/yaheshmaheshwaran/Lambri/issues/new/choose> and choose **Privacy or data request**.
  Never put personal details in the issue, which everyone can read: say what you need, and the owner replies there
  and asks for anything else in a private way.
- **A security problem**: report it privately at
  <https://github.com/yaheshmaheshwaran/Lambri/security/advisories/new>.

Lambri's owner is Yahesh M. This policy changes only with a new version of Lambri; the newest is always at
<https://yaheshmaheshwaran.github.io/Lambri/privacy/>.
