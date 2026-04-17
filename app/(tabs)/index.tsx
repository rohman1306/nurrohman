import { StatusBar, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.title}>Tugas Praktik</Text>
        <Text style={styles.subtitle}>Mobile Programming</Text>
      </View>

      {/* Card Section */}
      <View style={styles.card}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>NAMA MAHASISWA</Text>
          <Text style={styles.value}>Nur Rohman Baidillah</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={styles.label}>NOMOR INDUK MAHASISWA</Text>
          <Text style={styles.valueText}>23050528</Text>
        </View>
      </View>

      {/* Footer / Status Decoration */}
      <View style={styles.footer}>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>Aktif</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A", // Dark theme yang elegan
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  header: {
    marginBottom: 40,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#F8FAFC",
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    color: "#38BDF8", // Warna aksen biru muda
    fontWeight: "500",
    marginTop: 4,
    textTransform: "uppercase",
  },
  card: {
    backgroundColor: "#1E293B",
    width: "100%",
    borderRadius: 24,
    padding: 30,
    borderWidth: 1,
    borderColor: "#334155",
    // Shadow untuk iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    // Elevation untuk Android
    elevation: 10,
  },
  infoRow: {
    marginVertical: 10,
  },
  label: {
    fontSize: 12,
    color: "#94A3B8",
    fontWeight: "700",
    marginBottom: 8,
    letterSpacing: 1.5,
  },
  value: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#F1F5F9",
  },
  valueText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#38BDF8",
    fontFamily: "monospace", // Memberikan kesan teknis/coding
  },
  divider: {
    height: 1,
    backgroundColor: "#334155",
    marginVertical: 20,
  },
  footer: {
    marginTop: 30,
  },
  statusBadge: {
    backgroundColor: "rgba(56, 189, 248, 0.1)",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#38BDF8",
  },
  statusText: {
    color: "#38BDF8",
    fontWeight: "600",
    fontSize: 14,
  },
});