# Build Instructions for Life Milestones Android App

The project is configured as a React Native Expo project with Native code (Prebuild).

## Prerequisites

1.  **Node.js**: Ensure Node.js is installed.
2.  **Dependencies**: Run `npm install` in the project root.
3.  **Android SDK**: If building locally, you need the Android SDK and Java (JDK 17/21) installed and configured (`ANDROID_HOME` environment variable set).

## Option 1: Build with EAS (Recommended)

Expo Application Services (EAS) can build the APK for you, either in the cloud or locally.

1.  **Install EAS CLI**:
    ```bash
    npm install -g eas-cli
    ```

2.  **Login to Expo** (if using cloud build):
    ```bash
    eas login
    ```

3.  **Build APK**:
    ```bash
    eas build --platform android --profile preview
    ```
    -   This will generate a downloadable APK file.
    -   Add `--local` flag to build locally if you have the Android SDK setup: `eas build --platform android --profile preview --local`.

## Option 2: Build with Gradle (Local)

You can use the standard Android Gradle build process.

1.  **Navigate to Android directory**:
    ```bash
    cd android
    ```

2.  **Build Debug APK**:
    ```bash
    ./gradlew assembleDebug
    ```
    -   The APK will be located at: `android/app/build/outputs/apk/debug/app-debug.apk`

3.  **Build Release APK**:
    -   You will need to configure signing keys in `android/app/build.gradle` or generated via EAS.
    -   Run: `./gradlew assembleRelease`

## Running in Emulator

To run the app directly in an Android Emulator or connected device:

```bash
npx expo run:android
```
