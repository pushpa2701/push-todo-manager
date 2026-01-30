# Task Expert Pro ✨

> Helping you pretend your life is organized.

A delightful, colorful, and keyboard-friendly todo app built with React, TypeScript, and Vite. All your tasks are stored locally in your browser—no server, no signup, no drama!

## 🎨 Features

### Core Functionality
- ✅ **Full CRUD operations** - Create, read, update, and delete tasks
- 📊 **Dual progress tracking**:
  - Manual slider (0-100%)
  - Subtask-based with weighted completion
- 🔍 **Powerful filtering & search** - Filter by completion status, priority, tags, or search text
- 📈 **Flexible sorting** - Sort by date, priority, progress, or title
- 🎯 **Bulk actions** - Complete, archive, or delete multiple tasks at once
- ⏮️ **Undo/Redo** - Whoops? No problem! (in-memory, resets on refresh)

### User Experience
- ⌨️ **Keyboard shortcuts** - Be a productivity ninja!
- 🎨 **Beautiful, colorful UI** - Gradients, animations, and fun everywhere
- 📱 **Fully responsive** - Works great on mobile and desktop
- 💾 **Offline-first** - No internet? No problem!
- 🎭 **Informal & fun** - Because organizing shouldn't be boring

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + N` | Focus on new task input |
| `Ctrl + F` | Focus on search |
| `Ctrl + Z` | Undo last action |
| `Ctrl + Y` | Redo action |
| `Ctrl + A` | Select all visible tasks |
| `Ctrl + D` | Deselect all tasks |
| `Delete` | Delete selected tasks |
| `Escape` | Close modals / Clear search |
| `Shift + ?` | Show shortcuts help |

## 🎯 Usage Guide

### Creating Tasks
1. Type your task in the input field
2. Choose progress mode:
   - **Manual Slider**: Slide to set progress manually
   - **Subtasks**: Create weighted subtasks for automatic progress calculation

### Managing Tasks
- **Click checkbox** to select multiple tasks
- **Click circle icon** to mark complete
- **Click title** to expand/collapse details
- **Hover over task** to reveal action buttons (edit, archive, delete)

### Subtasks (Weighted Progress)
When using subtask mode:
1. Click the **+** button on a task
2. Enter subtask title and weight (1-100)
3. Check off subtasks to automatically update parent progress
4. Higher weights = more impact on overall progress

### Filtering & Sorting
- Use the **search bar** to find tasks by title, description, or tags
- Click **Filters** to show/hide completed tasks, archived tasks, or filter by priority
- Click **sort buttons** to organize tasks your way

### Bulk Actions
1. Select multiple tasks using checkboxes
2. Use the floating action bar at the bottom:
   - **Complete** - Mark all as done
   - **Archive** - Hide from main view
   - **Delete** - Remove permanently

## 🎨 Color Scheme

The app uses a vibrant color palette:
- **Primary**: Purple to Pink gradients
- **Accent**: Teal/Cyan tones
- **Priority Colors**:
  - 🔥 High = Red
  - ⚡ Medium = Yellow
  - 🌱 Low = Green

## 📦 Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Beautiful icons
- **LocalStorage API** - Data persistence

## 🌐 Deployment

This app is ready to deploy to Vercel (or any static hosting):

```bash
# Build the app
npm run build

# The dist/ folder is ready to deploy
```

### Deploy to Vercel
1. Push to GitHub
2. Import project in Vercel
3. Deploy! (it's automatic)

Or use the Vercel CLI:
```bash
npm install -g vercel
vercel
```

## 🔒 Privacy

All task data is stored in your browser's localStorage. Nothing is sent to any server. Your tasks are yours alone!

## 🎭 Philosophy

This app embraces the reality that todo lists are often about *feeling* productive rather than *being* productive. So we've made it:
- **Fun** - Because adulting is hard enough
- **Colorful** - Gray is for spreadsheets
- **Forgiving** - Undo/redo for your inevitable mistakes
- **Honest** - "Helping you pretend your life is organized" 😉

## 📝 License

MIT - Do whatever you want with it!

## 🤝 Contributing

Feel free to fork, improve, and share! This is a fun project meant to be hacked on.

---

Made with 💜 and a healthy dose of procrastination

*Remember: A task list is just organized anxiety* ✨
