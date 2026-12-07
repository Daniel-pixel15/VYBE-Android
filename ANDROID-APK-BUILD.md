# VYBE Android APK build

This project is configured to build an installable Android debug APK using GitHub Actions.

## Build steps
1. Create a GitHub repository and upload the contents of this folder (the files inside `VYBE`, not the outer folder).
2. Open the repository's **Actions** tab.
3. Select **Build VYBE Android APK** and choose **Run workflow** (or push to the `main` branch).
4. When the workflow completes successfully, open that run and download the **VYBE-Android-APK** artifact.
5. Extract the artifact ZIP. The APK inside is `app-debug.apk`. Transfer it to the Android phone and install it. Android may ask you to allow installs from that source.

The workflow creates the native Android project, generates launcher icon resources from `assets/icon.png`, syncs the VYBE web app, and builds the APK.

The launcher icon source is the exact image supplied for VYBE; it is not redrawn.
