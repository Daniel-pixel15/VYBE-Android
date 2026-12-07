# VYBE — personal wishlist and budget

Continued from the supplied HTML/CSS/JavaScript project.

## Included improvements
- Neutral graphite/black frosted-glass finish; no navy tint.
- Four large category shortcuts on Home; all five remain available in Lists.
- Categories: Clothes, Shoes, Food, Cosmetics, Essentials.
- Existing category labels are migrated when the app loads.
- Edit saved items from their detail screen.
- Item cards show category and price.
- Photos are resized to a maximum 960px edge and JPEG-compressed before saving.
- Backup export/import remains in Budget.

## Run as a web app
Open `index.html` in a browser or serve this folder from a local/static web server. For PWA installation, serve it over HTTPS (or localhost), then use the browser's Install app / Add to Home screen option.

## Build an Android APK
This folder includes Capacitor configuration. To create the native Android project and build an APK:
1. Install Node.js LTS and Android Studio with Android SDK/platform tools.
2. In this folder run `npm install`.
3. Run `npx cap add android` (only the first time).
4. Run `npx cap sync android`.
5. Run `npx cap open android`; in Android Studio choose Build → Build Bundle(s) / APK(s) → Build APK(s).
The debug APK is normally generated at `android/app/build/outputs/apk/debug/`.

## Data and backup
Wishlist data is stored locally in browser/WebView local storage. Export regularly from Budget → Data backup → Export backup. Restore with Import backup. Photos are compressed, but very large collections may still reach browser/WebView storage limits.

## Testing status
JavaScript syntax was checked in this build. A native APK has not been compiled here because Android SDK/Gradle tooling is not installed. Test the APK on the target Samsung phone, especially photo selection, backup restore, and persistence after force-closing.
