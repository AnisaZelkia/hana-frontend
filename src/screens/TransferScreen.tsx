import { router } from "expo-router";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    View,
} from "react-native";
import {
    Button,
    HelperText,
    Snackbar,
    Text,
    TextInput,
} from "react-native-paper";
import { api } from "../services/api";

export default function TransferScreen() {
  const [targetAccountNumber, setTargetAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  const [targetTouched, setTargetTouched] = useState(false);
  const [amountTouched, setAmountTouched] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const numericAmount = Number(amount.replace(/\D/g, ""));

  const targetError =
    targetTouched &&
    (!targetAccountNumber.trim() || targetAccountNumber.trim().length < 6);

  const amountError =
    amountTouched && (!numericAmount || numericAmount < 10000);

  const isValid =
    targetAccountNumber.trim().length >= 6 && numericAmount >= 10000;

  const formatAmount = (value: string) => {
    const onlyNumber = value.replace(/\D/g, "");

    if (!onlyNumber) {
      setAmount("");
      return;
    }

    const formatted = new Intl.NumberFormat("id-ID").format(Number(onlyNumber));
    setAmount(formatted);
  };

  const handleSubmit = async () => {
    setTargetTouched(true);
    setAmountTouched(true);

    if (!isValid) {
      setMessage("Data transfer belum valid");
      return;
    }

    try {
      setLoading(true);

      await api.transfer({
        targetAccountNumber: targetAccountNumber.trim(),
        amount: numericAmount,
        note: note.trim(),
      });

      setMessage("Transfer berhasil");

      setTimeout(() => {
        router.replace("/home");
      }, 1000);
    } catch (error: any) {
      setMessage(error?.response?.data?.message || "Transfer gagal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.wrapper}
      behavior={Platform.select({ ios: "padding", android: undefined })}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Button mode="text" onPress={() => router.back()}>
            Back
          </Button>
          <Text style={styles.title}>Transfer</Text>
          <Text style={styles.subtitle}>
            Transfer overbooking to another account in the same bank
          </Text>
        </View>

        <View style={styles.card}>
          <TextInput
            label="Target Account Number"
            value={targetAccountNumber}
            mode="outlined"
            keyboardType="number-pad"
            onBlur={() => setTargetTouched(true)}
            onChangeText={setTargetAccountNumber}
            left={<TextInput.Icon icon="bank-outline" />}
            error={targetError}
            style={styles.input}
          />
          <HelperText type="error" visible={targetError}>
            Nomor rekening tujuan minimal 6 digit
          </HelperText>

          <TextInput
            label="Amount"
            value={amount}
            mode="outlined"
            keyboardType="number-pad"
            onBlur={() => setAmountTouched(true)}
            onChangeText={formatAmount}
            left={<TextInput.Affix text="Rp" />}
            error={amountError}
            style={styles.input}
          />
          <HelperText type="error" visible={amountError}>
            Minimal transfer Rp10.000
          </HelperText>

          <TextInput
            label="Note Optional"
            value={note}
            mode="outlined"
            multiline
            numberOfLines={3}
            onChangeText={setNote}
            left={<TextInput.Icon icon="note-text-outline" />}
            style={styles.input}
          />

          <View style={styles.summary}>
            <Text style={styles.summaryLabel}>Transfer Summary</Text>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryText}>Target</Text>
              <Text style={styles.summaryValue}>
                {targetAccountNumber || "-"}
              </Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryText}>Amount</Text>
              <Text style={styles.summaryValue}>
                Rp {amount || "0"}
              </Text>
            </View>
          </View>

          <Button
            mode="contained"
            loading={loading}
            disabled={loading}
            onPress={handleSubmit}
            style={styles.button}
            contentStyle={styles.buttonContent}
          >
            Submit Transfer
          </Button>
        </View>
      </ScrollView>

      <Snackbar
        visible={!!message}
        onDismiss={() => setMessage("")}
        duration={3000}
      >
        {message}
      </Snackbar>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#F3F6FB",
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    paddingTop: 56,
  },
  header: {
    marginBottom: 24,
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
    lineHeight: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 20,
  },
  input: {
    backgroundColor: "#FFFFFF",
  },
  summary: {
    backgroundColor: "#F8FAFC",
    borderRadius: 18,
    padding: 16,
    marginTop: 16,
  },
  summaryLabel: {
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  summaryText: {
    color: "#64748B",
  },
  summaryValue: {
    color: "#0F172A",
    fontWeight: "800",
  },
  button: {
    marginTop: 20,
    borderRadius: 14,
  },
  buttonContent: {
    height: 52,
  },
});