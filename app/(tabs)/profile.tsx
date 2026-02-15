
import { View, Text, StyleSheet, ScrollView, Platform, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { colors } from "@/styles/commonStyles";
import { IconSymbol } from "@/components/IconSymbol";
import React from "react";

export default function ProfileScreen() {
  const router = useRouter();

  const handleBackPress = () => {
    console.log("User tapped back button - returning to meditation");
    router.back();
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Back button in top-left corner */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={handleBackPress}
        activeOpacity={0.6}
      >
        <IconSymbol
          ios_icon_name="chevron.left"
          android_material_icon_name="arrow-back"
          size={24}
          color={colors.textSecondary}
        />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>About This Practice</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Method Principles</Text>
          <Text style={styles.text}>This is a Free Mental Attitude meditation.</Text>
          <Text style={styles.text}>It does not matter what happens during meditation.</Text>
          <Text style={styles.text}>It matters how you feel after.</Text>
          <Text style={styles.text}>Thoughts are not a problem.</Text>
          <Text style={styles.text}>No effort. No control.</Text>
          <Text style={styles.text}>Meditation is like brushing the brain.</Text>
          <Text style={styles.text}>If you can read a book, it is quiet enough.</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Practice Schedule</Text>
          <Text style={styles.text}>Practice twice per day.</Text>
          <Text style={styles.text}>Morning and evening sessions recommended.</Text>
          <Text style={styles.text}>Find a quiet, comfortable place.</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Timer Phases</Text>
          <Text style={styles.phaseText}>-1:00 to 0:00</Text>
          <Text style={styles.text}>Arrival phase. Close your eyes and settle.</Text>
          
          <Text style={styles.phaseText}>0:00 to 20:00</Text>
          <Text style={styles.text}>Mantra phase. Think HAUM effortlessly.</Text>
          
          <Text style={styles.phaseText}>20:00 to 21:00</Text>
          <Text style={styles.text}>Rest phase. Stop the mantra and rest.</Text>
          
          <Text style={styles.phaseText}>21:00+</Text>
          <Text style={styles.text}>Complete. Take your time opening your eyes.</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>The Mantra</Text>
          <Text style={styles.mantraText}>HAUM</Text>
          <Text style={styles.text}>Think it effortlessly, like a whisper in the mind.</Text>
          <Text style={styles.text}>If the mind wanders, gently return to the mantra.</Text>
          <Text style={styles.text}>No force. No concentration.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: Platform.OS === "android" ? 48 : 0,
  },
  backButton: {
    position: "absolute",
    top: Platform.OS === "android" ? 64 : 60,
    left: 24,
    zIndex: 10,
    padding: 8,
  },
  scrollContent: {
    paddingHorizontal: 32,
    paddingTop: 40,
    paddingBottom: 60,
  },
  header: {
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "300",
    color: colors.text,
    textAlign: "center",
    letterSpacing: 2,
  },
  section: {
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "400",
    color: colors.text,
    marginBottom: 16,
    letterSpacing: 1,
  },
  text: {
    fontSize: 16,
    fontWeight: "300",
    color: colors.textSecondary,
    lineHeight: 26,
    marginBottom: 8,
  },
  phaseText: {
    fontSize: 16,
    fontWeight: "400",
    color: colors.text,
    marginTop: 12,
    marginBottom: 4,
  },
  mantraText: {
    fontSize: 32,
    fontWeight: "300",
    color: colors.text,
    textAlign: "center",
    letterSpacing: 8,
    marginVertical: 20,
  },
});
