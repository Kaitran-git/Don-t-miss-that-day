import React, { useMemo, useState } from "react";
import { SafeAreaView, View, Text, Pressable, Platform } from "react-native";
import { StatusBar } from "expo-status-bar";
import DateTimePicker from "@react-native-community/datetimepicker";

/** Helpers to make the math clear and consistent */
function startOfDay(d) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}
function endOfDay(d) {
  const x = new Date(d);
  x.setHours(23, 59, 59, 999);
  return x;
}
function diffDays(fromDate, toDate) {
  const ms = endOfDay(toDate) - startOfDay(fromDate);
  // Ceil so today → today counts as 0, tomorrow → 1, etc.
  return Math.ceil(ms / (1000 * 60 * 60 * 24));
}

export default function App() {
  const [dueDate, setDueDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  // Compute once per render
  const today = useMemo(() => new Date(), []);
  const daysLeft = diffDays(today, dueDate);

  // Build a friendly headline
  const headline =
    daysLeft > 1
      ? `${daysLeft} days left`
      : daysLeft === 1
      ? "1 day left"
      : daysLeft === 0
      ? "Due today!"
      : `${Math.abs(daysLeft)} day(s) overdue`;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "black" }}>
      <StatusBar style="light" />
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", gap: 18, padding: 24 }}>
        <Text style={{ color: "white", fontSize: 14, letterSpacing: 1 }}>
          DUE DATE TRACKER
        </Text>

        <Text style={{ color: "white", fontSize: 36, fontWeight: "bold", textAlign: "center" }}>
          {headline}
        </Text>

        <Text style={{ color: "lightgray", fontSize: 16 }}>
          Target: {dueDate.toDateString()}
        </Text>

        <Pressable
          onPress={() => setShowPicker(true)}
          style={{
            backgroundColor: "gray",
            paddingVertical: 14,
            paddingHorizontal: 18,
            borderRadius: 14,
            width: "100%",
            maxWidth: 380,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "white", fontSize: 16, fontWeight: "600" }}>
            Change Date
          </Text>
        </Pressable>

        {showPicker && (
          <View style={{ width: "100%", maxWidth: 380, backgroundColor: "black", borderRadius: 12 }}>
            <DateTimePicker
              value={dueDate}
              mode="date"
              display={Platform.OS === "ios" ? "inline" : "default"}
              onChange={(event, selected) => {
                if (Platform.OS === "android") setShowPicker(false);
                if (selected) setDueDate(selected);
              }}
              minimumDate={new Date(2000, 0, 1)}
              maximumDate={new Date(2100, 11, 31)}
              themeVariant="dark"
            />
            {Platform.OS === "ios" && (
              <Pressable
                onPress={() => setShowPicker(false)}
                style={{ paddingVertical: 12, alignItems: "center", borderTopWidth: 1, borderTopColor: "gray" }}
              >
                <Text style={{ color: "white" }}>Done</Text>
              </Pressable>
            )}
          </View>
        )}

        <Text style={{ color: "lightgray", fontSize: 14, textAlign: "center" }}>
          Tip: pick any date in the future or past to see how days change.
        </Text>
      </View>
    </SafeAreaView>
  );
}
