# WebServiceContacts — COMP3074

React Native External Web Service Lab | Taharim Haque | 101418321

A JavaScript Expo app that fetches contacts from JSONPlaceholder. The list uses FlatList; selecting a row passes only its user ID into React Navigation's native stack, then the Details screen makes its own request. The full record is displayed, including address, geo and company. Tapping the phone opens the Android dialer using Linking; the full original phone text is shown, while separators and extensions are removed from the dialer URI for compatibility. It does not place a call automatically.

## Run on Windows / Android Studio

This project intentionally uses Expo SDK 54, React Native 0.81 and React 19.1 to match the earlier COMP3074 project and SDK 54 Expo Go installation. Use Node.js 20.19.4+ (a compatible LTS version is recommended). No native Gradle project is necessary for Expo Go.

1. Extract the ZIP. Open the inner `WebServiceContacts` folder containing `package.json` in a terminal. Android Studio is needed for Device Manager, not for the green Run button.
2. In Android Studio, open Tools > Device Manager and start an Android virtual device. If using Expo Go, install the SDK 54 version if it is not already installed: https://expo.dev/go?device=false&platform=android&sdkVersion=54 . Uninstall an incompatible newer Expo Go before installing the older APK.
3. Run these commands in the project folder (not its parent):

   ```sh
   npm install
   npx expo install --check
   npm test
   npm run android
   ```

   `npm install` creates `package-lock.json`. Include that file when committing your project. If PowerShell blocks scripts, use `npm.cmd` and `npx.cmd` instead.
4. If the online Expo startup fails with `fetch failed`, ensure SDK 54 Expo Go is already installed, then run `npx expo start --offline --clear` and press A. Do not combine `--offline` with `--localhost`. Offline mode only affects Expo CLI: the emulator must still have internet access to retrieve actual contacts.
5. If necessary, check `https://jsonplaceholder.typicode.com/users` in the emulator browser. A working API should return a JSON array. Allow local network access if Expo Go prompts. If Expo cannot connect to Metro, check Windows firewall and restart the server. Do not disable your firewall globally.

## Lab files

- `App.js`: NavigationContainer, native stack, Contacts and Details routes.
- `src/api/usersApi.js`: fetch + async/await, HTTP status checking, JSON conversion, separate collection and single-user requests.
- `src/components/ContactRow.js`: tappable name/email list row.
- `src/components/DetailRow.js`: reusable label/value and optional link row.
- `src/components/RequestState.js`: loading spinner, error and retry UI.
- `src/screens/ContactListScreen.js`: useEffect, useState, FlatList, stable ID keys, name filter and navigation with userId.
- `src/screens/ContactDetailsScreen.js`: second API call using route.params, ScrollView, complete nested fields and external app links.
- `src/utils/`: reusable search and URL formatting functions.
- `tests/`: Node unit tests with mocked Fetch API responses; fixtures are test-only, never used as app data.

## Optional extensions included

Name search, mailto link, website link, geo map link, Retry and reusable loading/error UI. The project remains JavaScript, following the main lab; optional TypeScript conversion was not performed. Email/map/phone apps depend on the installed Android handlers; errors are shown as an alert and do not erase the contact record.

## Emulator demonstration checklist

Complete these checks on your emulator and record the actual outcomes. Host-side tests are not a substitute for the emulator.

| Test | Expected result | Actual result |
|---|---|---|
| Launch | App opens on Android Emulator | Not yet tested |
| Load contacts | Loading indicator followed by live API users | Not yet tested |
| Contact names | FlatList displays names and emails | Not yet tested |
| Select contact | Details matches selected ID (test at least two different users) | Not yet tested |
| Complete data | Name, ID, username, email, phone, website, street, suite, city, ZIP, lat, lng, company name, catch phrase and business | Not yet tested |
| Back navigation | Native header Back returns to Contacts | Not yet tested |
| Phone | Tap phone to open dialer, without placing a call | Not yet tested |
| Network error | Disable emulator internet then reload/retry; readable error appears; restore network and Retry | Not yet tested |
| Search | Type a known name, clear to restore full list | Not yet tested |
| Extra links | Email, website and map open or report missing handler | Not yet tested |

Suggested evidence: capture the loaded contact list, selected contact details (scroll to show address and company), dialer, return to list, and error/retry state. The lab asks for demonstration on the Android Emulator; follow any separate instructor instructions for how to submit your source or evidence. Do not mark unperformed tests as passed.

## Test results from development environment

11/11 Node unit tests passed (mocked requests, status errors, invalid payloads/IDs, link formatting and search). All 10 JavaScript/JSX source files parsed successfully. npm registry access and Android SDK/emulator were unavailable, so dependency installation, Metro bundling, live API requests and native UI integration were not verified here. No package-lock.json is fabricated; generate it via npm install.

## Git

Commit `App.js`, `index.js`, `app.json`, `package.json`, generated `package-lock.json`, `src/`, `tests/`, `.gitignore`, and `README.md`. The `.gitignore` excludes node_modules, .expo, and IDE/generated native folders. Do not commit credentials or signing keys.

## References

- Provided COMP3074 React Native External Web Service Lab instructions, Parts 1–13.
- https://jsonplaceholder.typicode.com/users
- https://reactnative.dev/docs/network
- https://reactnative.dev/docs/linking
- https://reactnavigation.org/docs/7.x/getting-started/
- https://reactnavigation.org/docs/7.x/native-stack-navigator/
- https://expo.dev/changelog/sdk-54
