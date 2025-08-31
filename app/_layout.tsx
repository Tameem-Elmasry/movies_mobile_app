import { Stack } from "expo-router";
import "./globals.css";
import { StatusBar } from "react-native";
import { UserProvider } from "@/context/UserContext";
import Toast from "react-native-toast-message";
import CustomToast from "@/components/customToast";

export default function RootLayout() {
    return (
        <UserProvider>
            <StatusBar hidden={true} />
            <Stack>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen
                    name="movies/[id]"
                    options={{ headerShown: false }}
                />
            </Stack>
            <Toast
                config={{
                    myCustom: (props) => <CustomToast {...props} />,
                }}
            />
        </UserProvider>
    );
}
