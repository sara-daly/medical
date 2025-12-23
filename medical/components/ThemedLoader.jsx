import { useColorScheme, ActivityIndicator, StyleSheet } from "react-native";
import { Colors } from "../constants/Colors";
import ThemedView from "./ThemedView";

const ThemeLoader = () => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme] ?? Colors.light;

    return (
        <ThemedView style={styles.themedLoader}>
            <ActivityIndicator size="large" color={theme.text} />
        </ThemedView>
    );
};

export default ThemeLoader;

const styles = StyleSheet.create({
    themedLoader: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
});
