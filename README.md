# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

## Adding a ne book 

1. Add a new book to the `BOOKS` data array head to the `app/data/books.ts` file.
use the following format:

```typescript
export const BOOKS: Book[] = [
  {
    id: '1', // make sure the id is not used before
    title: "Alice's Adventures in Wonderland", // book title
    author: 'Lewis Carroll', // book author
    content: `Down the Rabbit-Hole...`, // book content, spacing the content with new lines usee " "

  },
];
```

## To change anything in the books view page view head to 
app/book/[id].tsx

## To change the dsplay of the books list head to 
app/books.tsx

## To change the aap name ,version and other info head to 
app.json

## i a
