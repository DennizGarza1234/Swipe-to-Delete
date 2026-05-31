# Swipe-to-Delete App

## Overview

This project implements a production-style **Swipe-to-Delete** interaction using **React Native**, **React Native Reanimated**, and **React Native Gesture Handler**. The application allows users to swipe list items horizontally to reveal a delete action. Items only delete after passing a defined threshold and are removed smoothly using animation.

The project demonstrates modern mobile UI techniques including gesture handling, native-thread animations, threshold-based interactions, and synchronized state management.

---

## Features

- Display a list of items using a FlatList.
- Swipe items horizontally using Gesture.Pan().
- Real-time card movement using Reanimated shared values.
- Threshold-based deletion logic.
- Spring animation to return items when the threshold is not reached.
- Smooth off-screen deletion animation.
- Height collapse animation before state updates.
- State synchronization using runOnJS().
- Responsive and fluid user experience.

---

## Technologies Used

- React Native
- Expo Router
- React Native Reanimated
- React Native Gesture Handler
- TypeScript

---

## Installation

### Clone the Repository

```bash
git clone <repository-url>
cd SwipeToDeleteApp
```

### Install Dependencies

```bash
npm install
```

### Install Required Libraries

```bash
npx expo install react-native-reanimated react-native-gesture-handler
```

### Start the Application

```bash
npx expo start
```

---

## Project Structure

```text
src/
└── app/
    ├── _layout.tsx
    ├── index.tsx
    └── explore.tsx
```

The Swipe-to-Delete implementation is located in:

```text
src/app/index.tsx
```

---

## How It Works

### Swipe Gesture

Each card uses a Pan Gesture to track horizontal movement.

```tsx
Gesture.Pan()
```

The foreground card follows the user's finger using a shared animation value.

### Threshold Detection

A delete threshold is calculated as:

```tsx
const DELETE_THRESHOLD = SCREEN_WIDTH * 0.4;
```

If the swipe distance is less than 40% of the screen width, the card returns to its starting position.

```tsx
withSpring(0)
```

If the swipe distance exceeds 40%, the card animates off-screen.

```tsx
withTiming(-SCREEN_WIDTH)
```

### Collapse Animation

After the card exits the screen:

1. Height animates to zero.
2. The item visually collapses.
3. State updates only after animation completion.

This prevents sudden layout jumps and creates a smooth user experience.

---

## Test Cases

### Normal Test Cases

#### Test Case 1: Small Swipe

**Action:**
Swipe an item slightly left.

**Expected Result:**
Item returns to its original position.

**Result:**
Pass

---

#### Test Case 2: Medium Swipe Below Threshold

**Action:**
Swipe left but remain below 40% of screen width.

**Expected Result:**
Item springs back to its starting position.

**Result:**
Pass

---

#### Test Case 3: Swipe Beyond Threshold

**Action:**
Swipe left beyond 40% of screen width.

**Expected Result:**
Item animates off-screen, collapses, and is removed.

**Result:**
Pass

---

### Edge Test Cases

#### Edge Case 1: Fast Flick Gesture

**Action:**
Quickly flick an item left.

**Expected Result:**
Gesture still follows threshold logic and behaves correctly.

**Result:**
Pass

---

#### Edge Case 2: Boundary Threshold Swipe

**Action:**
Release the item near the 40% threshold.

**Expected Result:**
Consistent behavior based on swipe distance.

**Result:**
Pass

---

#### Edge Case 3: Multiple Consecutive Deletions

**Action:**
Delete several items in succession.

**Expected Result:**
All items delete correctly without layout glitches.

**Result:**
Pass

---

## Assignment Requirements Checklist

### UI Layout

- [x] Render at least 5 items
- [x] Use FlatList
- [x] Foreground card layer
- [x] Background delete layer
- [x] Trash icon displayed

### Gesture Handling

- [x] Uses Gesture.Pan()
- [x] Horizontal movement only
- [x] Real-time translation updates

### Threshold Behavior

- [x] Under 40% returns with Spring animation
- [x] Over 40% deletes item

### State Synchronization

- [x] Off-screen animation
- [x] Height collapse animation
- [x] State updates after animation completion
- [x] No visual jumps

---

## Demonstration Video

The accompanying demonstration video includes:

1. Small swipe returning to start position.
2. Medium swipe returning to start position.
3. Successful deletion after threshold.
4. Fast flick gesture.
5. Threshold boundary test.
6. Multiple sequential deletions.

---

## Youtube
https://www.youtube.com/watch?v=YpqQzN9vjfc

---

## Author

Denniz Garza

Course Assignment: Swipe-to-Delete Interaction using React Native Reanimated and Gesture Handler