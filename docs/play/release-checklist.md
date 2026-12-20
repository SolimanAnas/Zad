# Zad Video Maker — Play release checklist

The standalone editor lives in `SolimanAnas/Zad` at `https://solimananas.github.io/Zad/`. The Tasbee7 app and Play listing are separate. This checklist does not authorize production publishing.

## Website candidate
- [x] Point the editor, sharing caption and canonical metadata at Zad rather than Tasbee7.
- [x] Make activation clean up only old Zad shell caches; preserve ambiguous legacy caches, recitations, translations and sibling-app storage.
- [x] Link the Arabic and English privacy policy from Settings. Verify the support inbox and owner-specific practices before submission.
- [ ] Merge and verify the candidate on public Pages before handing Google a privacy-policy URL.

## Android package and device gate
- [ ] Check if a Zad draft already exists in Play Console. Keep its package identity if one exists; otherwise choose a new ID distinct from `io.github.solimananas.twa` before creating it. Do not create a replacement or reuse Tasbee7’s key by accident.
- [ ] Prefer the existing PWA in a Trusted Web Activity first. Build an Android App Bundle targeting at least API 36 with the current supported Android tooling; no keystore or passwords in the repository.
- [ ] Use the **Play app-signing** certificate fingerprint, not the upload key. Add Zad’s entry to `https://solimananas.github.io/.well-known/assetlinks.json` at the origin root; **preserve each existing association**. A file inside `/Zad/` will not verify the origin. This cross-repository change is not made by this PR.
- [ ] Install from the internal track on two Android devices. Verify full-screen launch with no browser bar, microphone allow/deny and retry, an imported clip, Shorts export and playback, a longer landscape export, Share to another app and Save. Try a cold connection and airplane-mode reopen after downloading resources. Confirm an upgrade preserves projects and does not disturb other installed apps.
- [ ] If the Play account is subject to the new-personal-account rules, complete the required closed test before requesting production access. The count and period are managed per app, not carried from another listing.

## App content and rights
- [ ] Set the content rating, intended audience, ads and app access from the actual signed build. No sign-in is present in the web editor. Do not infer the audience from the nature of the Quran content.
- [ ] Fill Data safety **after** confirming the signed build, browser/wrapper behavior and provider requests. The web source records/imports media on-device; no upload endpoint for user media was found. GitHub Pages, EveryAyah, and Quran.com receive ordinary internet requests. Review the actual flows, SDKs and optional support emails; do not auto-select “no data collected.”
- [ ] Confirm rights to bundled Qur’an text, fonts, translations, templates, backgrounds and sticker illustrations, plus the right to distribute exports containing each streamed recording. In-app availability does not establish redistribution rights. Keep Tanzil attribution and its non-commercial limitation. Verify assets and audio terms or clear permissions before public release; do not infer coverage from the repository’s MIT code license.
- [ ] Approve store copy, icon, feature graphic and screenshots; check them in the store preview. Recheck physical-device behavior before using any Android-specific claims.

Sources: [Play listing](https://support.google.com/googleplay/android-developer/answer/9859152), [graphics](https://support.google.com/googleplay/android-developer/answer/9866151), [target API](https://support.google.com/googleplay/android-developer/answer/11926878), [Data safety](https://support.google.com/googleplay/android-developer/answer/10787469), [closed testing](https://support.google.com/googleplay/android-developer/answer/14151465), [TWA and signing](https://developer.chrome.com/docs/android/trusted-web-activity/android-for-web-devs), [Tanzil terms](https://tanzil.net/trans/).
