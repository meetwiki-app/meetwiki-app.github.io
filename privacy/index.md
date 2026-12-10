---
title: "MeetWiki Privacy Policy"
lang: en
---

[English](/meetwiki/) · [简体中文](/meetwiki/zh-hans/) · [繁體中文](/meetwiki/zh-hant/)

[Support](/meetwiki/) · [Privacy Policy](/meetwiki/privacy/) · [Terms of Use](/meetwiki/terms/)

# MeetWiki Privacy Policy

Effective date: December 10, 2026
Developer: MeetWiki
Contact: meetwiki.app@outlook.com

MeetWiki is an app that records meetings on your Mac, transcribes them and turns them into notes. This policy explains what content MeetWiki handles and where it goes.

## In short

MeetWiki has no servers of its own. Your recordings, screenshots, transcripts, notes and knowledge base are stored on your own Mac. The developer cannot access them and collects no usage analytics.
The **text** of your meetings and notes is sent to an AI model service only after you have set one up yourself and agreed to it. Figures inside documents you import are also sent to it while “have the model read figures” is turned on.

## Content MeetWiki processes on your Mac

| Content | When it is created | Where it is stored |
|---|---|---|
| Microphone recordings | When you start recording a meeting | The app's data folder on this Mac |
| System audio (what other participants say in an online meeting) | When you record an online meeting (when recording several meetings at once, each meeting records the audio of its own app; a meeting set to record all apps excludes the apps the other meetings are recording) | Same |
| Screenshots and, optionally, a screen recording | When timed screenshots or screen recording is turned on | Same |
| Camera captures (whiteboard, projector) | When you choose a camera as the picture source | Same |
| Transcripts, speaker identification results, text recognized in screenshots | During and after recording, generated on-device | Same |
| Notes, mind maps, to-dos, knowledge base entries | After you generate notes | Same |
| Audio, video, images, documents and web pages you import | When you import them | Same |
| Notes you write, and voice notes you dictate with the microphone (transcribed on-device) | When you write or dictate them | Same (Markdown files in the “Notes” folder) |
| Voiceprints (used to recognize the same person in later meetings) | When you name a speaker and choose to remember them | Same |
| API keys for AI model services | When you enter them | The Keychain on this Mac |

Speech-to-text uses the speech recognition built into macOS. Speaker identification uses models installed with the app or downloaded to your Mac. Both run on-device; recordings are never uploaded.

By default the data folder is inside the app's own container; you can move it to another folder in Settings. The content is gone once you delete the data folder or uninstall the app.

## Content that leaves your Mac

**Sent to the AI model service you set up.** When you generate notes, mind maps, to-dos or knowledge base entries, or use Q&A, MeetWiki sends the text of the meeting to the model service you configured in Settings. This includes:
the transcript, text recognized in screenshots and pictures (which may include participant names shown in a meeting app's window), notes you take during the meeting, the meeting title, location and participants, existing notes, the questions you type in Q&A, and the names of the catalog folders, tags and knowledge base entries already in your library (so that the model reuses the same names; their content is not included).

Notes you write yourself are sent to the same model service in these four cases:

- When you use an AI rewrite (Polish, Shorten, Expand, Translate Chinese ↔ English): the text you selected, or the whole note if nothing is selected.
- When you ask a question about a note: the note's title and full text, the summaries of the meetings and documents it links to, and the names of the knowledge base entries it links to (for a meeting note, also the summary of that meeting). While answering, the model may also search and read other meetings and documents on your Mac, just as in meeting Q&A.
- When you organize a note: its title, date and text, plus the tags already in your library and the names, types and aliases of existing knowledge base entries.
- After you finish dictating a voice note ("Correct with AI when finished", on by default; you can turn it off while dictating, and nothing is sent when it is off): the text recognized from that dictation, together with your custom vocabulary and the names of knowledge base entries, so that the model can correct recognition errors.

The audio itself and images in your notes are never sent.
**Recordings, screenshots, screen recordings and photos themselves are never sent.**

There is one exception: figures inside documents you import (web pages and documents). While “Have the model read figures when organizing documents” is on (it is on by default and can be turned off in Settings > General) and your model supports images,
MeetWiki sends the figures in that document (up to 8 per document) to the same model service so that it can describe the structure of topology diagrams, architecture diagrams and flowcharts as text. Meeting screenshots and photos you import are not included.
To check whether a model supports images, MeetWiki sends one small built-in test image that contains none of your content.

- Before sending content to a service for the first time, MeetWiki explains this and asks for your consent. You can withdraw it in Settings > About & Privacy.
- The content is handled by the provider you chose under its own privacy policy and terms. The developer of MeetWiki does not receive or see it, and does not store your API key.
- If you use a model that runs on your Mac (for example Ollama), the text does not leave your Mac either.

**Downloading model files.** The live speaker identification model is downloaded from a model hosting site the first time you use it. This only downloads files and uploads none of your content; like any website, the host sees your network address.

**Opening imported web pages.** When you import a web page file, MeetWiki displays it in the background to read its content, just as a browser would, and the page may load images and scripts it references from the internet. No sign-in information is used and no browsing data is kept.

**Calendar and location.** With your permission, MeetWiki reads upcoming events from the system calendar to list your meetings and fill in the title and participants (read-only). Location is used only to label in-person meetings with a place name; only the place name is saved. Both are optional and neither is sent to the developer. The place name and participants are part of the meeting information and are sent along with the meeting text to the model service you configured when you generate notes.

## What MeetWiki does not do

- It does not collect or upload usage analytics or crash reports, and contains no ads or third-party tracking code.
- It does not require an account.
- It does not use your content to train models. Whether your chosen model provider does is governed by that provider's terms.

## Recording other people

MeetWiki reminds you before recording starts. When you record several meetings at once (Meeting Clone: up to three, one of which can be an in-person meeting), the reminder appears again before each additional meeting starts (unless you previously chose not to show it again). While several meetings are recorded, the ones you are not listening to are muted by MeetWiki but are still recorded and transcribed, and the menu bar and the window list every meeting being recorded. If no one speaks for a long time, MeetWiki reminds you and then ends the recording automatically. Before you record what other people say, tell them and get their consent. Recording laws differ by jurisdiction, and you are responsible for making sure you are allowed to record.

## In-app purchases

Purchases are processed by Apple. MeetWiki never receives your payment details; it only learns from the system whether a purchase is valid.

## Children

MeetWiki is not directed at children under 13.

## Changes to this policy

If the policy changes materially, the change will be described in the app's release notes and on this page, and the effective date will be updated.

## Contact

Questions about this policy: meetwiki.app@outlook.com
