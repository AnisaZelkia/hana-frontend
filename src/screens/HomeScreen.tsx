import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { ActivityIndicator, Button, Snackbar, Text } from "react-native-paper";
import BalanceCard from "../components/BalanceCard";
import MenuCard from "../components/MenuCard";
import { api, BalanceResponse } from "../services/api";
import { storage } from "../utils/storage";

export default function HomeScreen() {
  const [balance, setBalance] = useState<BalanceResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");

  const loadBalance = async () => {
    try {
      const data = await api.getBalance();
      setBalance(data);
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message || "Gagal mengambil data saldo"
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadBalance();
    }, [])
  );

  const handleRefresh = () => {
    setRefreshing(true);
    loadBalance();
  };

  const handleLogout = async () => {
    await storage.removeToken();
    router.replace("/");
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading account...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
      }
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome Back</Text>
          <Text style={styles.name}>{balance?.accountName || "User"}</Text>
        </View>

        <Button mode="text" onPress={handleLogout}>
          Logout
        </Button>
      </View>

      <BalanceCard
        accountName={balance?.accountName || "-"}
        accountNumber={balance?.accountNumber || "-"}
        balance={balance?.balance || 0}
      />

      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <MenuCard
        title="Transfer"
        subtitle="Transfer to another account"
        icon="bank-transfer-out"
        onPress={() => router.push("/transfer")}
      />

      <MenuCard
        title="Transaction History"
        subtitle="View your transaction activities"
        icon="history"
        onPress={() => router.push("/history")}
      />

      <Snackbar
        visible={!!errorMessage}
        onDismiss={() => setErrorMessage("")}
        duration={3000}
      >
        {errorMessage}
      </Snackbar>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F6FB",
  },
  content: {
    padding: 24,
    paddingTop: 64,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  greeting: {
    color: "#64748B",
    fontSize: 14,
  },
  name: {
    color: "#0F172A",
    fontSize: 24,
    fontWeight: "900",
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 14,
  },
  center: {
    flex: 1,
    backgroundColor: "#F3F6FB",
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 12,
    color: "#64748B",
  },
});