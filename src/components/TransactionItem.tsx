import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { StyleSheet, View } from "react-native";
import { List, Text } from "react-native-paper";
import { Transaction } from "../services/api";

type Props = {
  item: Transaction;
  onPress: () => void;
};

export default function TransactionItem({ item, onPress }: Props) {
  const isOut =
    item.transactionType === "TRANSFER_OUT" || item.transactionType === "DEBIT";

  const amountText = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(item.amount);

  return (
    <List.Item
      onPress={onPress}
      style={styles.item}
      title={item.description}
      description={new Date(item.transactionDate).toLocaleString("id-ID")}
      titleStyle={styles.title}
      descriptionStyle={styles.description}
      left={() => (
        <View
          style={[
            styles.iconBox,
            { backgroundColor: isOut ? "#FEE2E2" : "#DCFCE7" },
          ]}
        >
          <MaterialCommunityIcons
            name={isOut ? "arrow-up-right" : "arrow-down-left"}
            size={24}
            color={isOut ? "#DC2626" : "#16A34A"}
          />
        </View>
      )}
      right={() => (
        <View style={styles.amountBox}>
          <Text style={[styles.amount, { color: isOut ? "#DC2626" : "#16A34A" }]}>
            {isOut ? "-" : "+"}
            {amountText}
          </Text>
          <Text style={styles.status}>{item.status || "SUCCESS"}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  title: {
    fontWeight: "800",
    color: "#0F172A",
  },
  description: {
    color: "#64748B",
    fontSize: 12,
  },
  amountBox: {
    justifyContent: "center",
    alignItems: "flex-end",
  },
  amount: {
    fontWeight: "800",
    fontSize: 13,
  },
  status: {
    color: "#94A3B8",
    fontSize: 11,
    marginTop: 4,
  },
});