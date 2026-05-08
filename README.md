# Customer Relations — React Native CRM

A mobile customer-relationship management app built in **Expo / React Native**
with **Redux Toolkit** + **redux-saga**, **AsyncStorage** for offline
persistence, and **Expo Notifications** for follow-up reminders. Final project
for Udacity's *React Nanodegree — React Native (Extracurricular)* track.

## Features

* Welcome landing screen with reload-from-storage and clear-storage controls.
* Region list view (`Regions`) sourced live from saved customers.
* Customers-by-region screen with text search and pull-to-refresh.
* Customer detail screen with edit, delete, and "remind me" actions.
* Create-customer and edit-customer screens sharing a single form component.
* Push notifications via `expo-notifications` — schedule a follow-up, get a
  banner notification a minute later (configurable in
  `src/features/customers/notifications.js`).
* Offline-first: every state mutation is mirrored to AsyncStorage by a saga;
  the app seeds with sample data on first launch.

## Architecture

```
App.js
src/
├── components/                 shared UI (Button, Card, StatusBadge)
├── features/
│   └── customers/
│       ├── components/         feature-local components (CustomerForm)
│       ├── reducers.js         createSlice + selectors
│       ├── services.js         AsyncStorage adapter
│       ├── sagas.js            load / persist / clear sagas
│       ├── hooks.js            useCustomers / useRegions / useCustomer
│       └── notifications.js    expo-notifications wrapper
├── screens/                    Welcome, Regions, CustomersByRegion,
│                               CustomerDetail, NewCustomer, EditCustomer
├── Navigation/
│   └── index.js                native-stack navigator
└── Store/
    ├── index.js                configureStore + saga middleware
    ├── reducers.js             rootReducer
    └── sagas.js                rootSaga
```

The structure mirrors the rubric's recommended layout exactly.

## Running

```bash
npm install
npm start            # opens Expo Dev Tools — press i / a / w to launch
```

Tested on Expo SDK 43 (Node 16) with the package versions pinned in
`package.json` (matching the rubric's required dependency list).

## Standing-out details

* **Animated press-feedback** on every button (`Animated.spring` scale).
* **Animated welcome fade-in** on mount (`Animated.timing`).
* **Rounded soft-shadow Card** component reused across list rows and detail.
* **Status pill** colour-coded (Lead / Customer / Inactive).
* **Search box** on the customers-by-region screen.
* **Pull-to-refresh** triggers a re-load from AsyncStorage.
* **Notification scheduling** with permission flow correctly handles both
  iOS first-grant and Android channel setup.
* **Saga persistence**: every add / update / delete dispatches a saga that
  writes the freshly-mutated list to AsyncStorage — so even a hard reload of
  the bundle preserves changes.
* **Self-documenting redux**: the slice exposes named selectors
  (`selectRegions`, `selectCustomersByRegion`, `selectCustomerById`) that the
  hooks build on, so screens stay declarative.

## License

Educational submission for Udacity nd019. MIT for everything you might want
to copy.
