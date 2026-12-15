# نور القرآن | Noor Quran

A native Android and iOS Quran companion with an Arabic-first interface, a full-screen mushaf reader, selected-ayah playback, saved ayat, and microphone-based memorization practice.

## Features

- Arabic interface by default, with an English language option.
- Mushaf reading with surah and juz navigation, Arabic page layout, optional translation, and adjustable Quran font size.
- Reciter choices: Mishary Alafasy, Abdul Basit, Abdulrahman Al-Sudais, and Mahmoud Khalil Al-Husary.
- Theme choices: emerald and gold, night, blue, and light.
- Memorization mode hides the current ayah. The user recites into the microphone; if the device speech recognizer's Arabic transcript matches the ayah closely enough, the app reveals it. Otherwise it stays hidden for another attempt.
- Personal bookmarks and a daily reading goal.
- Noor Quran app name and custom icon for PWA, Android, and iOS builds.

The full Uthmani Quran text, surah names, and juz structure are bundled with the app and cached locally. Reading, search, bookmarks, and memorization comparison do not call a Quran API. Amiri Quran is bundled as a local font. Recitation audio is cached on device after playback; use “Save surah audio” while online to prepare a whole surah for offline playback.

Speech recognition is supplied by the phone's native speech service. Arabic offline recognition depends on the Arabic speech model installed and supported by the device. Comparison checks recognized words, not tajweed, makhraj, or formal recitation certification. It is an approximate transcript comparison, not tajweed, makhraj, or formal recitation certification. Recognition availability and transcript quality vary by device and Arabic locale. The Android and iOS apps request microphone and speech recognition permission only for memorization mode.

## Android APK

The [Noor Quran Android APK workflow](https://github.com/KpLr0/Fil-/actions/workflows/quran-android.yml) builds the debug APK and uploads it as a ZIP artifact. Open the latest successful run, download `noor-quran-android-apk`, extract the ZIP, and install `app-debug.apk`. If Android blocks installation, allow installs from the app you used to open the file (for example, Files or Chrome), then retry.

## iOS IPA

The **Noor Quran iOS IPA** workflow builds an unsigned IPA package when Apple signing assets are not configured. That package is not installable on an iPhone until signed.

For a signed App Store IPA, configure these GitHub Actions repository secrets:

- `IOS_CERTIFICATE_P12_BASE64`: base64-encoded Apple distribution certificate
- `IOS_CERTIFICATE_PASSWORD`: certificate password
- `IOS_PROVISIONING_PROFILE_BASE64`: App Store profile for bundle ID `com.noor.quran`
- `IOS_TEAM_ID`: Apple Developer team ID

The profile name expected by the current export step is **Noor Quran AppStore**. The iOS workflow also adds the microphone and speech recognition permission explanations to the generated native app.

