---
title: Lambri help
permalink: /help/
---

# Help

[← Lambri](../)

## "Lambri can't be opened" or "Apple could not verify Lambri"

Lambri isn't notarized by Apple yet (notarization costs money; Lambri is free). Open
**System Settings → Privacy & Security**, scroll down to the line about Lambri and click **Open Anyway**, then confirm.
You do this once per Mac. If there is no such line, open Lambri from Applications once more and look again.

## What the permissions are for

macOS asks only when you first use the feature.

| Permission | Used for | Without it |
|---|---|---|
| Accessibility | Reading the text you select in other apps, filling forms with My Info, the AI Guide | Use the clipboard instead; everything else works |
| Screen Recording | A screenshot of the part of the screen you choose, the AI Guide | No screenshots |
| Automation (Safari) | The AI Agent, in a Safari window it opens for each task | No AI Agent |
| Microphone and Speech Recognition | Talking to Lambri (only while you hold the shortcut or tap the microphone); speech becomes text on your Mac | Type instead |

Change any of them in **System Settings → Privacy & Security**.

## After an update, a feature stopped working

macOS sometimes forgets a permission when a new version is installed (Beta 1 isn't signed with a paid Apple
certificate). In **System Settings → Privacy & Security → Accessibility** (or **Screen Recording**), select Lambri,
remove it with **−**, then open Lambri and allow it again.

## Lambri AI says the daily limit is used up

Lambri AI is free, so the online AI has a daily limit for each student and one for everyone together. It starts again
at 00:00 UTC (05:30 in India). Meanwhile, use Local AI (Settings → AI Provider).

## I'm under 18

Everything works with **Local AI**, which runs on your Mac. Online AIs (Lambri AI, and Custom at an online server) are
only for people aged 18 or older, under their own terms. You can change your answer in
**Settings → AI Provider → Your age**.

## Delete my Lambri AI account and data

In **Settings → AI Provider**, click **Delete…**. Your email and everything the server kept about you are deleted.
See the [privacy policy](../privacy/) for the details. You don't need a GitHub account for this.

## Remove Lambri from my Mac

1. Quit Lambri (Settings → About → Quit).
2. Drag **Lambri** from Applications to the Bin.
3. To remove your saved chats, settings and models too, delete the folder `~/Library/Application Support/Lambri`
   (in Finder: **Go → Go to Folder…**). Local AI models are in `~/.ollama` if you have no other use for Ollama.
4. My Info and keys are in the Keychain: open **Keychain Access** and search for "Lambri".

## Report a problem

- **A bug, or a question about your data**:
  [open an issue on GitHub](https://github.com/yaheshmaheshwaran/Lambri/issues/new/choose).
  Never put passwords, keys, phone numbers or other personal details in an issue: everyone can read it.
- **A security problem**:
  [report it privately](https://github.com/yaheshmaheshwaran/Lambri/security/advisories/new).
  Only the owner sees it.
