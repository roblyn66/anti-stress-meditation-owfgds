
import React, { useState, useEffect, useRef } from "react";
import { StyleSheet, View, Text, TouchableOpacity, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { colors } from "@/styles/commonStyles";
import { IconSymbol } from "@/components/IconSymbol";

export default function HomeScreen() {
  const router = useRouter();
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Timer starts at -60 seconds (-1:00)
  const displaySeconds = elapsedSeconds - 60;

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const formatTime = (seconds: number) => {
    const isNegative = seconds < 0;
    const absSeconds = Math.abs(seconds);
    const mins = Math.floor(absSeconds / 60);
    const secs = absSeconds % 60;
    const sign = isNegative ? "-" : "";
    const formattedMins = String(mins);
    const formattedSecs = String(secs).padStart(2, "0");
    return `${sign}${formattedMins}:${formattedSecs}`;
  };

  const getPhaseText = () => {
    if (displaySeconds < 0) {
      return "Close your eyes. Let the body settle. No effort.";
    } else if (displaySeconds >= 0 && displaySeconds < 1200) {
      return "Think the mantra HAUM effortlessly.";
    } else if (displaySeconds >= 1200 && displaySeconds < 1260) {
      return "Stop thinking the mantra. Just rest.";
    } else {
      return "Meditation complete. Take your time.";
    }
  };

  const getSecondaryText = () => {
    if (displaySeconds >= 0 && displaySeconds < 1200) {
      return "If the mind wanders, gently return.";
    }
    return "";
  };

  const handleStartPause = () => {
    console.log("User tapped Start/Pause button");
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    console.log("User tapped Reset button");
    setIsRunning(false);
    setElapsedSeconds(0);
  };

  const handleInfoPress = () => {
    console.log("User tapped info button - navigating to About");
    router.push("/(tabs)/profile");
  };

  const phaseText = getPhaseText();
  const secondaryText = getSecondaryText();
  const timeDisplay = formatTime(displaySeconds);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Subtle info button in top-right corner */}
      <TouchableOpacity
        style={styles.infoButton}
        onPress={handleInfoPress}
        activeOpacity={0.6}
      >
        <IconSymbol
          ios_icon_name="info.circle"
          android_material_icon_name="info"
          size={24}
          color={colors.textSecondary}
        />
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.appTitle}>Anti-Stress Meditation</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.timerContainer}>
          <Text style={styles.timer}>{timeDisplay}</Text>
        </View>

        <View style={styles.instructionContainer}>
          <Text style={styles.instruction}>{phaseText}</Text>
          {secondaryText ? (
            <Text style={styles.secondaryInstruction}>{secondaryText}</Text>
          ) : null}
        </View>

        <View style={styles.controls}>
          <TouchableOpacity
            style={styles.controlButton}
            onPress={handleStartPause}
            activeOpacity={0.7}
          >
            <IconSymbol
              ios_icon_name={isRunning ? "pause.fill" : "play.fill"}
              android_material_icon_name={isRunning ? "pause" : "play-arrow"}
              size={32}
              color={colors.text}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.controlButton}
            onPress={handleReset}
            activeOpacity={0.7}
          >
            <IconSymbol
              ios_icon_name="arrow.clockwise"
              android_material_icon_name="refresh"
              size={32}
              color={colors.text}
            />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: Platform.OS === "android" ? 48 : 0,
  },
  infoButton: {
    position: "absolute",
    top: Platform.OS === "android" ? 64 : 60,
    right: 24,
    zIndex: 10,
    padding: 8,
  },
  header: {
    paddingHorizontal: 32,
    paddingTop: 40,
    paddingBottom: 20,
  },
  appTitle: {
    fontSize: 18,
    fontWeight: "300",
    color: colors.text,
    textAlign: "center",
    letterSpacing: 2,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  timerContainer: {
    marginBottom: 80,
  },
  timer: {
    fontSize: 96,
    fontWeight: "200",
    color: colors.text,
    letterSpacing: 4,
  },
  instructionContainer: {
    marginBottom: 100,
    paddingHorizontal: 20,
    maxWidth: 500,
  },
  instruction: {
    fontSize: 20,
    fontWeight: "300",
    color: colors.text,
    textAlign: "center",
    lineHeight: 32,
    marginBottom: 16,
  },
  secondaryInstruction: {
    fontSize: 14,
    fontWeight: "300",
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 22,
  },
  controls: {
    flexDirection: "row",
    gap: 40,
  },
  controlButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.backgroundAlt,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.textSecondary,
  },
});
