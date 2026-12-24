---
title: Lambri — free AI study companion for Mac (beta)
---

# Lambri

**A small AI study companion that floats above every app on your Mac.** Select text and press <kbd>⌥⇧E</kbd> to
have it explained, ask a question with <kbd>⌥⇧Space</kbd>, practise with quizzes and hints, and let the AI Agent
and AI Guide help with tasks on websites and on your Mac. Free.

> **This is Beta 1.** It is the first public version: expect rough edges, and please
> [report what goes wrong](https://github.com/yaheshmaheshwaran/Lambri/issues/new/choose).

## Download

**[Download Lambri (Beta 1)](https://github.com/yaheshmaheshwaran/Lambri/releases)**: open the newest
release and click `Lambri-0.1.0.dmg`. Next to it is a `.sha256` file to check the download, if you like.

Needs **macOS 13 Ventura or later**. Built for Apple Silicon and Intel Macs; Beta 1 was tested on Apple Silicon only.

## Install

1. Open the DMG and drag **Lambri** into **Applications**.
2. Open Lambri from Applications. macOS says it can't check the app, because Lambri isn't notarized by Apple
   yet (that costs money; Lambri is free). Click **Done**.
3. Open **System Settings → Privacy & Security**, scroll down to the line about Lambri and click **Open Anyway**.
   Confirm with your password or Touch ID. You only do this once.
4. Lambri opens and welcomes you. It asks your age, then offers sign-in to Lambri AI (18 and up) and a few details
   for filling in forms; you can skip each. After that, click the small robot or press <kbd>⌥⇧Space</kbd>.

macOS asks for permissions only when you first use a feature that needs one (Accessibility to read selected text
and fill forms, Screen Recording for screenshots, and so on). See [Help](help/) for what each one is for.

## Choose an AI

- **Local AI**: runs on your Mac, free, private and offline. Settings → AI Provider → Install a model.
- **Lambri AI**: free online AI. Sign in with Google; there is a daily limit. For ages 18 and up.
- **Custom**: a server you choose, on your Mac (LM Studio) or online (Groq, OpenRouter or any OpenAI-compatible
  service, with your own key). Online servers are for ages 18 and up.

Under 18? Everything works with Local AI.

## Known limits of Beta 1

- **Not notarized**: the Open Anyway step above is needed once.
- **Permissions after an update**: macOS may ask again for Accessibility or Screen Recording after you install a
  new version. In System Settings, turn Lambri off and on again in that list.
- **Lambri AI has a shared free daily limit**: when it is used up, try again after 05:30 India time, or use Local AI.
- **Not tested yet** on Intel Macs, or on macOS 13 and 14.

## More

- [Help and common questions](help/)
- [Privacy policy](privacy/)
- [Licence](licence/)
- [Report a bug or a request about your data](https://github.com/yaheshmaheshwaran/Lambri/issues/new/choose)
- [Report a security problem privately](https://github.com/yaheshmaheshwaran/Lambri/security/advisories/new)
