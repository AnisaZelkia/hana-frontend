import { router } from "expo-router";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    View
} from "react-native";
import {
    Button,
    HelperText,
    Snackbar,
    Text,
    TextInput,
} from "react-native-paper";
import { api } from "../services/api";
import { storage } from "../utils/storage";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [securePassword, setSecurePassword] = useState(true);
  const [loading, setLoading] = useState(false);

  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");

  const emailError =
    emailTouched && (!email.trim() || !/^\S+@\S+\.\S+$/.test(email));

  const passwordError = passwordTouched && password.length < 6;

  const isFormValid =
    email.trim().length > 0 &&
    /^\S+@\S+\.\S+$/.test(email) &&
    password.length >= 6;

const handleLogin = async () => {
  setEmailTouched(true);
  setPasswordTouched(true);

  if (!isFormValid) {
    setErrorMessage("Email dan password belum valid");
    return;
  }

  try {
    setLoading(true);

    const response = await api.login({
      email: email.trim(),
      password,
    });

    console.log("LOGIN RESPONSE:", response);

const token = response.data.accessToken;

if (!token) {
  throw new Error("Token tidak ditemukan dari backend");
}

await storage.setToken(token);

router.replace("/home");

    await storage.setToken(token);

    router.replace("/home");
  } catch (error: any) {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Login gagal. Periksa email dan password.";

    setErrorMessage(message);
  } finally {
    setLoading(false);
  }
};
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: "padding", android: undefined })}
    >
      <View style={styles.header}>
        <View style={styles.logoBox}>
          <Text style={styles.logoText}>B</Text>
        </View>

        <Text style={styles.title}>Mobile Banking</Text>
        <Text style={styles.subtitle}>
          Login untuk melihat saldo dan melakukan transfer
        </Text>
      </View>

      <View style={styles.formCard}>
        <TextInput
          label="Email"
          value={email}
          mode="outlined"
          keyboardType="email-address"
          autoCapitalize="none"
          onBlur={() => setEmailTouched(true)}
          onChangeText={setEmail}
          left={<TextInput.Icon icon="email-outline" />}
          error={emailError}
          style={styles.input}
        />
        <HelperText type="error" visible={emailError}>
          Masukkan email yang valid
        </HelperText>

        <TextInput
          label="Password"
          value={password}
          mode="outlined"
          secureTextEntry={securePassword}
          onBlur={() => setPasswordTouched(true)}
          onChangeText={setPassword}
          left={<TextInput.Icon icon="lock-outline" />}
          right={
            <TextInput.Icon
              icon={securePassword ? "eye-outline" : "eye-off-outline"}
              onPress={() => setSecurePassword(!securePassword)}
            />
          }
          error={passwordError}
          style={styles.input}
        />
        <HelperText type="error" visible={passwordError}>
          Password minimal 6 karakter
        </HelperText>

        <Button
          mode="contained"
          loading={loading}
          disabled={loading}
          onPress={handleLogin}
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          Login
        </Button>
      </View>

      <Snackbar
        visible={!!errorMessage}
        onDismiss={() => setErrorMessage("")}
        duration={3000}
      >
        {errorMessage}
      </Snackbar>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    backgroundColor: "#F3F6FB",
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  logoBox: {
    width: 76,
    height: 76,
    borderRadius: 28,
    backgroundColor: "#1E3A8A",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  logoText: {
    color: "#FFFFFF",
    fontSize: 36,
    fontWeight: "900",
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#0F172A",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 20,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 20,
  },
  input: {
    backgroundColor: "#FFFFFF",
  },
  button: {
    marginTop: 12,
    borderRadius: 14,
  },
  buttonContent: {
    height: 52,
  },
});