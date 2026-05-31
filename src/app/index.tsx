import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Dimensions,
} from "react-native";

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from "react-native-reanimated";

import {
  Gesture,
  GestureDetector,
} from "react-native-gesture-handler";

const SCREEN_WIDTH = Dimensions.get("window").width;
const DELETE_THRESHOLD = SCREEN_WIDTH * 0.4;

const initialData = [
  { id: "1", title: "Email from Professor" },
  { id: "2", title: "Project Meeting Reminder" },
  { id: "3", title: "Flight Confirmation" },
  { id: "4", title: "Weekly Newsletter" },
  { id: "5", title: "System Notification" },
];

function SwipeableItem({ item, onDelete }) {
  const translateX = useSharedValue(0);
  const height = useSharedValue(80);
  const opacity = useSharedValue(1);

  const removeItem = () => {
    onDelete(item.id);
  };

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      if (event.translationX < 0) {
        translateX.value = event.translationX;
      }
    })
    .onEnd(() => {
      if (Math.abs(translateX.value) < DELETE_THRESHOLD) {
        translateX.value = withSpring(0);
      } else {
        translateX.value = withTiming(
          -SCREEN_WIDTH,
          { duration: 250 },
          () => {
            height.value = withTiming(
              0,
              { duration: 250 },
              (finished) => {
                if (finished) {
                  runOnJS(removeItem)();
                }
              }
            );

            opacity.value = withTiming(0, {
              duration: 250,
            });
          }
        );
      }
    });

  const cardStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: translateX.value,
        },
      ],
    };
  });

  const containerStyle = useAnimatedStyle(() => {
    return {
      height: height.value,
      opacity: opacity.value,
      marginBottom: height.value === 0 ? 0 : 10,
    };
  });

  return (
    <Animated.View style={[styles.itemWrapper, containerStyle]}>
      <View style={styles.deleteBackground}>
        <Text style={styles.trashIcon}>🗑️</Text>
      </View>

      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.card, cardStyle]}>
          <Text style={styles.cardText}>{item.title}</Text>
        </Animated.View>
      </GestureDetector>
    </Animated.View>
  );
}

export default function App() {
  const [items, setItems] = useState(initialData);

  const deleteItem = (id) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== id)
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Swipe to Delete</Text>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <SwipeableItem
            item={item}
            onDelete={deleteItem}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    backgroundColor: "#f2f2f2",
  },

  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginHorizontal: 20,
    marginBottom: 20,
  },

  itemWrapper: {
    overflow: "hidden",
    marginHorizontal: 20,
  },

  deleteBackground: {
    position: "absolute",
    right: 0,
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "#ff3b30",
    justifyContent: "center",
    alignItems: "flex-end",
    paddingRight: 25,
    borderRadius: 12,
  },

  trashIcon: {
    fontSize: 28,
  },

  card: {
    height: 80,
    backgroundColor: "white",
    justifyContent: "center",
    paddingHorizontal: 20,
    borderRadius: 12,
    elevation: 3,
  },

  cardText: {
    fontSize: 18,
  },
});