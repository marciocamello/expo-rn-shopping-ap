# 🛒 Shopping App

A shopping list application developed with **React Native** and **Expo**, created during the [Rocketseat](https://rocketseat.com.br) course.

## 📱 About the Project

Shopping App is a mobile application that allows users to manage their shopping lists in a practical and intuitive way. With a clean and modern interface, you can add items, mark them as purchased, and filter by status.

## ⚡ Features

- ✅ Add new items to the shopping list
- ✅ Mark items as purchased or pending
- ✅ Filter items by status (Pending/Purchased)
- ✅ Remove items from the list
- ✅ Local data persistence with AsyncStorage
- ✅ Responsive and intuitive interface

## 🚀 Technologies Used

- **React Native** - Mobile development framework
- **Expo** - React Native development platform
- **TypeScript** - JavaScript superset with static typing
- **AsyncStorage** - Local data storage
- **Lucide React Native** - Icon library
- **React Native SVG** - SVG support

## 📦 Project Structure

```
src/
├── @types/           # TypeScript type definitions
├── app/
│   └── home/         # Main application screen
├── assets/           # Visual resources (images, logos)
├── components/       # Reusable components
│   ├── Button/       # Button component
│   ├── Filter/       # Filter component
│   ├── Input/        # Text input component
│   ├── ShopItem/     # List item component
│   └── StatusIcon/   # Status icon component
└── storage/          # Local storage management
```

## 🔧 Prerequisites

Before getting started, you need to have installed:

- [Node.js](https://nodejs.org/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- An Android/iOS emulator or the Expo Go app on your device

## 📱 How to Run

1. **Clone the repository**

```bash
git clone <repository-url>
cd shopping-app
```

2. **Install dependencies**

```bash
npm install
```

3. **Run the project**

```bash
# Start development server
npm start

# For Android
npm run android

# For iOS
npm run ios

# For Web
npm run web
```

4. **View on device**
   - Use the **Expo Go** app to scan the QR Code
   - Or run on an emulator/simulator

## 🎯 How to Use

1. **Add Item**: Type the item name in the input field and tap the "+" button
2. **Mark as Purchased**: Tap the circle next to the item
3. **Filter**: Use the "Pending" and "Purchased" buttons to filter the view
4. **Remove**: Tap the trash icon to remove an item

## 🛠️ Main Components

- **Home**: Main screen with the shopping list
- **Input**: Input field for new items
- **Button**: Custom button for actions
- **Filter**: Status filters for items
- **ShopItem**: Individual list item with actions
- **StatusIcon**: Visual status icon for items

## 💾 Storage

The app uses **AsyncStorage** to persist data locally on the device, ensuring your shopping list is maintained between sessions.

## 📚 Learning

This project was developed with focus on:

- React Native fundamentals
- State management with hooks
- Local data persistence
- Componentization and reusability
- TypeScript in React Native projects
- Navigation and user interface

---

Developed with ❤️ during the **Rocketseat** course 🚀
