import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import {
    ActivityIndicator,
    Button,
    Dialog,
    Portal,
    Snackbar,
    Text,
} from "react-native-paper";
import TransactionItem from "../components/TransactionItem";
import { api, Transaction } from "../services/api";

export default function HistoryScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);

  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const loadTransactions = async () => {
    try {
      setLoading(true);
      const data = await api.getTransactionHistory();
      setTransactions(data);
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message || "Gagal mengambil transaction history"
      );
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadTransactions();
    }, [])
  );

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Button mode="text" onPress={() => router.back()}>
          Back
        </Button>
        <Text style={styles.title}>Transaction History</Text>
        <Text style={styles.subtitle}>View your latest transactions</Text>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>Loading transactions...</Text>
        </View>
      ) : (
        <FlatList
          data={transactions}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TransactionItem
              item={item}
              onPress={() => setSelectedTransaction(item)}
            />
          )}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>No Transaction</Text>
              <Text style={styles.emptyText}>
                Transaction history will appear here
              </Text>
            </View>
          }
        />
      )}

      <Portal>
        <Dialog
          visible={!!selectedTransaction}
          onDismiss={() => setSelectedTransaction(null)}
          style={styles.dialog}
        >
          <Dialog.Title>Transaction Detail</Dialog.Title>

          <Dialog.Content>
            <DetailRow
              label="Description"
              value={selectedTransaction?.description || "-"}
            />
            <DetailRow
              label="Type"
              value={selectedTransaction?.transactionType || "-"}
            />
            <DetailRow
              label="Amount"
              value={
                selectedTransaction
                  ? formatCurrency(selectedTransaction.amount)
                  : "-"
              }
            />
            <DetailRow
              label="Date"
              value={
                selectedTransaction
                  ? new Date(
                      selectedTransaction.transactionDate
                    ).toLocaleString("id-ID")
                  : "-"
              }
            />
            <DetailRow
              label="Source Account"
              value={selectedTransaction?.sourceAccountNumber || "-"}
            />
            <DetailRow
              label="Target Account"
              value={selectedTransaction?.targetAccountNumber || "-"}
            />
            <DetailRow
              label="Status"
              value={selectedTransaction?.status || "SUCCESS"}
            />
          </Dialog.Content>

          <Dialog.Actions>
            <Button onPress={() => setSelectedTransaction(null)}>Close</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      <Snackbar
        visible={!!errorMessage}
        onDismiss={() => setErrorMessage("")}
        duration={3000}
      >
        {errorMessage}
      </Snackbar>
    </View>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F6FB",
    paddingTop: 56,
  },
  header: {
    paddingHorizontal: 24,
    marginBottom: 18,
  },
  title: {
    fontSize: 30,
    fontWeight: "900",
    color: "#0F172A",
    marginTop: 8,
  },
  subtitle: {
    color: "#64748B",
    fontSize: 14,
    marginTop: 8,
  },
  list: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 12,
    color: "#64748B",
  },
  empty: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 28,
    alignItems: "center",
    marginTop: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#0F172A",
  },
  emptyText: {
    color: "#64748B",
    marginTop: 8,
    textAlign: "center",
  },
  dialog: {
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
  },
  detailRow: {
    marginBottom: 14,
  },
  detailLabel: {
    color: "#64748B",
    fontSize: 12,
    marginBottom: 4,
  },
  detailValue: {
    color: "#0F172A",
    fontSize: 15,
    fontWeight: "800",
  },
});