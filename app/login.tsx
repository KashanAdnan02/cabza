import { LogoWhite } from "@/components/logo-white";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { CabzaColors, Fonts } from "@/constants/theme";
import { Feather } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  LayoutChangeEvent,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

export default function LoginScreen() {
  const router = useRouter();
  const emailInputRef = useRef<TextInput | null>(null);
  const passwordInputRef = useRef<TextInput | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"user" | "driver">("user");
  const [showPassword, setShowPassword] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const toggleWidth = useSharedValue(0);
  const position = useSharedValue(0);
  const dragStartPosition = useSharedValue(0);
  const passwordIconScale = useSharedValue(1);
  const passwordIconTilt = useSharedValue(0);

  useEffect(() => {
    position.value = withSpring(role === "driver" ? 1 : 0, {
      damping: 35,
      stiffness: 150,
    });
  }, [role]);

  const onToggleLayout = (e: LayoutChangeEvent) => {
    const { width } = e.nativeEvent.layout;
    toggleWidth.value = width;
  };

  const snapToRole = (value: number) => {
    setRole(value > 0.5 ? "driver" : "user");
  };

  const panGesture = Gesture.Pan()
    .minDistance(2)
    .onStart(() => {
      dragStartPosition.value = position.value;
    })
    .onUpdate((e) => {
      const w = toggleWidth.value;
      const segmentWidth = w > 0 ? (w - 2) / 2 : 1;
      const delta = e.translationX / segmentWidth;
      const next = dragStartPosition.value + delta;
      position.value = Math.max(0, Math.min(1, next));
    })
    .onEnd((e) => {
      const w = toggleWidth.value;
      const segmentWidth = w > 0 ? (w - 2) / 2 : 1;
      const velocityFactor = e.velocityX / segmentWidth;
      const current = position.value;
      const target = current + velocityFactor * 0.15 > 0.5 ? 1 : 0;
      position.value = withSpring(target, {
        damping: 20,
        stiffness: 200,
      });
      runOnJS(snapToRole)(target);
    });

  const pillAnimatedStyle = useAnimatedStyle(() => {
    const w = toggleWidth.value;
    const segmentWidth = w > 0 ? (w - 8) / 2 : 0;
    return {
      width: segmentWidth,
      transform: [{ translateX: segmentWidth * position.value }],
    };
  });

  const passwordIconAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: passwordIconScale.value },
      { rotateZ: `${passwordIconTilt.value}rad` },
    ],
  }));

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
    passwordIconScale.value = 0.85;
    passwordIconScale.value = withSpring(1, {
      damping: 14,
      stiffness: 220,
    });
    passwordIconTilt.value = withSpring(passwordIconTilt.value + Math.PI, {
      damping: 18,
      stiffness: 260,
    });
  };

  const onLogin = () => {
    // TODO: wire up real auth
    console.log("Login pressed", { email, password, role });
    router.replace({ pathname: "/(tabs)" } as any);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ThemedView style={styles.container}>
        <View style={styles.header}>
          <LogoWhite width={200} height={60} />
        </View>

        <View style={styles.form}>
          <ThemedText style={styles.formTitle}>Log in to your account</ThemedText>

          <GestureDetector gesture={panGesture}>
            <View style={styles.toggleRow} onLayout={onToggleLayout}>
              <Animated.View
                style={[styles.togglePill, pillAnimatedStyle]}
                pointerEvents="none"
              />
              <TouchableOpacity
                style={styles.toggleSegment}
                onPress={() => setRole("user")}
                activeOpacity={1}
              >
                <ThemedText
                  style={[
                    styles.toggleLabel,
                    role === "user" && styles.toggleLabelSelected,
                  ]}
                >
                  User
                </ThemedText>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.toggleSegment}
                onPress={() => setRole("driver")}
                activeOpacity={1}
              >
                <ThemedText
                  style={[
                    styles.toggleLabel,
                    role === "driver" && styles.toggleLabelSelected,
                  ]}
                >
                  Driver
                </ThemedText>
              </TouchableOpacity>
            </View>
          </GestureDetector>

          <View style={styles.fieldGroup}>
            <ThemedText style={styles.label}>Email</ThemedText>
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => emailInputRef.current?.focus()}
              style={[
                styles.inputContainer,
                emailFocused && styles.inputContainerFocused,
              ]}
            >
              <View style={styles.inputIconBubble}>
                <Feather name="mail" size={18} color="#9CA3AF" />
              </View>
              <TextInput
                ref={emailInputRef}
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                style={styles.input}
                placeholderTextColor="#9CA3AF"
                onFocus={() => setEmailFocused(true)}
                onBlur={() => setEmailFocused(false)}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.fieldGroup}>
            <ThemedText style={styles.label}>Password</ThemedText>
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => passwordInputRef.current?.focus()}
              style={[
                styles.inputContainer,
                passwordFocused && styles.inputContainerFocused,
              ]}
            >
              <View style={styles.inputIconBubble}>
                <Feather name="lock" size={18} color="#9CA3AF" />
              </View>
              <TextInput
                ref={passwordInputRef}
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                secureTextEntry={!showPassword}
                style={styles.input}
                placeholderTextColor="#9CA3AF"
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
              />
              <TouchableOpacity
                style={styles.passwordToggle}
                onPress={togglePasswordVisibility}
                activeOpacity={0.8}
              >
                <Animated.View style={passwordIconAnimatedStyle}>
                  <Feather
                    name={showPassword ? "eye-off" : "eye"}
                    size={18}
                    color="#6B7280"
                  />
                </Animated.View>
              </TouchableOpacity>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.cta} onPress={onLogin}>
            <ThemedText style={styles.ctaText}>Continue</ThemedText>
          </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryCta}>
              <ThemedText style={styles.secondaryCtaText}>
                Don&apos;t have an account? <Link href="/register" style={styles.secondaryCtaLink}>Register</Link>
              </ThemedText>
            </TouchableOpacity>
        </View>

        <ThemedText style={styles.footerText}>
          By continuing you agree to Cabza&apos;s Terms & Privacy Policy.
        </ThemedText>
      </ThemedView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 72,
    paddingBottom: 32,
    justifyContent: "space-between",
  },
  header: {
    marginBottom: 32,
    paddingTop: 8,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  form: {
    paddingBottom: 32,
    flexGrow: 1,
    justifyContent: "center",
  },
  secondaryCtaLink: {
    color: CabzaColors.primary,
    fontFamily: Fonts.gilroyMedium,
    fontSize: 16,
  },
  formTitle: {
    textAlign: "center",
    fontSize: 22,
    fontFamily: Fonts.gilroyMedium,
    marginBottom: 24,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
  },
  input: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  inputContainerFocused: {
    borderColor: CabzaColors.primary,
    shadowColor: CabzaColors.primary,
    shadowOpacity: 0.16,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  inputIconBubble: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  passwordToggle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  cta: {
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 999,
    backgroundColor: CabzaColors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: {
    color: CabzaColors.surface,
    fontSize: 17,
    fontWeight: "600",
  },
  footerText: {
    fontSize: 12,
    textAlign: "center",
    color: "#6B7280",
  },
  toggleRow: {
    flexDirection: "row",
    height: 48,
    borderRadius: 999,
    backgroundColor: "#E5E7EB",
    marginBottom: 24,
    position: "relative",
  },
  togglePill: {
    position: "absolute",
    left: 4,
    top: 4,
    bottom: 4,
    borderRadius: 999,
    backgroundColor: CabzaColors.primary,
  },
  toggleSegment: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  toggleLabel: {
    fontSize: 15,
    fontWeight: "500",
    color: "#6B7280",
  },
  toggleLabelSelected: {
    color: CabzaColors.surface,
    fontWeight: "600",
  },
  secondaryCta: {
    marginTop: 12,
    alignItems: "center",
  },
  secondaryCtaText: {
    fontSize: 14,
    color: CabzaColors.surface,
    fontWeight: "500",
  },
});

