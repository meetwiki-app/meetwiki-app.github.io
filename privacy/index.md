---
title: "MeetWiki Privacy Policy"
lang: en
---

[English](/) · [简体中文](/zh-hans/) · [繁體中文](/zh-hant/)

[MeetWiki](/) · [Support](/support/) · [Privacy Policy](/privacy/) · [Terms of Use](/terms/)

# MeetWiki Privacy Policy

Effective date: December 19, 2026
Developer: Leon Liu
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

## On iPhone and iPad

This policy also covers MeetWiki for iPhone and iPad. Where it says “your Mac”, read “your iPhone or iPad”. The rules are the same as on the Mac: no MeetWiki account, no MeetWiki server, and no analytics, ads or tracking. The developer collects none of your content and cannot see it. The differences are below.

### What stays on your iPhone or iPad

| Feature | What MeetWiki does | Where the content goes |
|---|---|---|
| Microphone and speech recognition | Records in-person meetings and turns speech into text with the speech recognition built into iOS, on the device; speakers are told apart on the device too | Stays on the device |
| Videos & Classes | After you start screen recording, MeetWiki records the picture and sound of what is playing on this device, and keeps a screenshot about every 30 seconds when the picture changes. The sound is transcribed and the screenshot text is read on the device. iOS shows its recording indicator the whole time. Sound from calls in calling and video-meeting apps is not passed to screen recording by iOS, so it can't be recorded | Stays on the device |
| Camera | Takes photos of a whiteboard, slides or paper. During a recording it can take one at intervals and keeps it only when the picture changes. Text is recognized on the device | Stays on the device |
| Photos | Reads only the photos and videos you pick in the system photo picker. Imported videos are transcribed, and a frame is read about every 30 seconds, on the device. MeetWiki does not read the rest of your library | Stays on the device |
| Calendar | Read only: lists upcoming meetings with their title and attendees | Stays on the device |
| Reminders | Only when you tap “Send to Reminders”: adds those to-dos. MeetWiki does not read or change your other reminders | Reminders on your device (and your own iCloud, if you sync Reminders) |
| Notifications and Live Activities | Pre-meeting reminders, and while recording, the timer and the latest transcribed line on the Lock Screen | Stays on the device |
| Keys for AI services | The key for your own AI service account | The Keychain on the device |

### What leaves your device, only when you choose it

| Feature | What MeetWiki does | Where the content goes |
|---|---|---|
| AI service | When you generate notes, organize a document or ask a question, the text listed above under “Content that leaves your Mac” is sent to the service you chose: transcripts, text read from screenshots and photos, and document text. The recordings, videos and photos themselves are not sent. With Apple Intelligence (On-Device), it is processed on the device. With Apple Intelligence (Cloud), offered on systems that support it, it is processed by Apple's Private Cloud Compute under Apple's privacy terms. With your own provider account (for example OpenRouter), you first agree on a screen that names the provider; the text then goes straight to that provider with your key, under its terms, and never through the developer. One exception: when you import a web page and your model can read images, the pictures in that page (up to 8) are sent to it so it can describe diagrams; a small built-in test image is sent once to check whether the model can read images. There is no switch for this on iPhone and iPad. Apple Intelligence does not read images | The service you chose |
| iCloud Sync | Off until you turn it on. Syncs between your devices through your own private iCloud database. By default only text syncs (meetings, transcripts, notes, to-dos, wiki, tags and knowledge base) plus the original files of imported documents and their text. Recordings, videos, and screenshots and photos each have their own switch, all off by default; you can also upload one meeting's media on its own. Turning a switch off keeps files already in iCloud unless you choose to delete them. Settings > iCloud Sync can delete all MeetWiki data from your iCloud | Your own iCloud. The developer cannot access it |
| Exchange folder for the Mac | “Send to Mac via iCloud After Notes Are Generated” (Settings > Files & Mac, on by default): after a meeting's notes are done, a package of that meeting is put into iCloud Drive › MeetWiki › From iPhone for MeetWiki on your Mac. By default it holds text and the original files of documents only; “Include recordings, video and screenshots” is off by default | Your own iCloud Drive |
| Markdown Mirror | Off until you turn it on: writes a Markdown copy of your wiki to your iCloud Drive | Your own iCloud Drive |
| Share and export | When you tap Share or Export, the file goes to the app or place you pick in the system share sheet. To share a screen video with sound, MeetWiki first combines it with the meeting recording into a temporary file on the device and deletes it afterwards | The app you pick |
| Downloads | The first time you use live speaker detection or “Remember Voices”, the model is downloaded from MeetWiki's GitHub page (github.com/meetwiki-app/models), or from hf-mirror.com if that can't be reached. When you import a web link, MeetWiki downloads that page. Nothing of yours is uploaded | Nothing is uploaded |

**Location.** MeetWiki for iPhone and iPad does not ask for your location in this version.

**Deleting your data.** Deleting the app removes everything stored on the device. Data you synced stays in your own iCloud until you delete it in Settings > iCloud Sync or in your iCloud settings.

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
