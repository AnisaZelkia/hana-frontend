import { StyleSheet, View } from "react-native";
import { Card, Text } from "react-native-paper";

type Props = {
  accountName: string;
  accountNumber: string;
  balance: number;
};

export default function BalanceCard({
  accountName,
  accountNumber,
  balance,
}: Props) {
  const formattedBalance = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(balance);

  return (
    <Card style={styles.card} mode="contained">
      <Card.Content>
        <Text style={styles.label}>Current Balance</Text>
        <Text style={styles.balance}>{formattedBalance}</Text>

        <View style={styles.row}>
          <View>
            <Text style={styles.subLabel}>Account Name</Text>
            <Text style={styles.value}>{accountName}</Text>
          </View>

          <View style={styles.right}>
            <Text style={styles.subLabel}>Account No</Text>
            <Text style={styles.value}>{accountNumber}</Text>
          </View>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    backgroundColor: "#1E3A8A",
    marginBottom: 24,
  },
  label: {
    color: "#DBEAFE",
    fontSize: 14,
    marginBottom: 8,
  },
  balance: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "800",
    marginBottom: 28,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  subLabel: {
    color: "#BFDBFE",
    fontSize: 12,
    marginBottom: 4,
  },
  value: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  right: {
    alignItems: "flex-end",
  },
});