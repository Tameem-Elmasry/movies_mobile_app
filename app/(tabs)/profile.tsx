import { View, Text, Image, TextInput, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import useFetch from "@/services/useFetch";
import { login, register } from "@/services/appwrite";
import { useUser } from "@/context/UserContext";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import {
    CircleCheck,
    DoorClosedLocked,
    FileLock,
    FileUser,
    IdCard,
    Lock,
    TicketX,
    User,
    User2,
    UserRoundPlus,
    UserRoundSearch,
    UserRoundX,
    UserX,
} from "lucide-react-native";
import { router } from "expo-router";
import Toast from "react-native-toast-message";

const Profile = () => {
    const { username, setUsername, logout } = useUser();
    const [usernameInput, setUsernameInput] = useState("");
    const [passwordInput, setPasswordInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [screen, setScreen] = useState<"register" | "login">("register");
    const [error, setError] = useState<string | null>(null);

    const { error: registerError, refetch: registerRefetch } = useFetch(
        () => register({ username: usernameInput, password: passwordInput }),
        false
    );

    const { error: loginError, refetch: loginRefetch } = useFetch(
        () => login({ username: usernameInput, password: passwordInput }),
        false
    );

    // MO EDIT THIS
    useEffect(() => {
        if (error) {
            if (error === "Invalid Credentials") {
                Toast.show({
                    type: "myCustom",
                    text1: "Invalid Credentials",
                    props: {
                        type: "error",
                        icon: TicketX,
                    },
                });
            }
        }
    }, [error]);

    // 🔹 Reset error on input change
    useEffect(() => {
        if (error) setError(null);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [usernameInput, passwordInput]);

    // 🔹 Sync errors from hooks
    useEffect(() => {
        if (registerError) setError(registerError);
        if (loginError) setError(loginError);
        if (error) {
            if (error === "Invalid Credentials") {
                Toast.show({
                    type: "myCustom",
                    text1: "Invalid Credentials",
                    props: {
                        type: "error",
                        icon: TicketX,
                    },
                });
            }
        }
    }, [registerError, loginError]);

    const handleRegister = async () => {
        if (!usernameInput.trim() || !passwordInput.trim()) {
            if (!usernameInput.trim() && passwordInput.trim()) {
                setError("Username is required");
                Toast.show({
                    type: "myCustom",
                    text2: "Username is Required",
                    props: {
                        type: "warning",
                        icon: FileUser,
                    },
                });
                return;
            } else if (usernameInput.trim() && !passwordInput.trim()) {
                setError("Password is required");
                Toast.show({
                    type: "myCustom",
                    text2: "Password is Required",
                    props: {
                        type: "warning",
                        icon: FileLock,
                    },
                });
                return;
            } else {
                setError("Username and password are required");
                Toast.show({
                    type: "myCustom",
                    text2: "Username and Password are Required",
                    props: {
                        type: "warning",
                        icon: IdCard,
                    },
                });
                return;
            }
        }
        try {
            setLoading(true);
            const newUser = await registerRefetch();

            if (newUser) {
                await setUsername(newUser.username);
                setUsernameInput("");
                setPasswordInput("");
                Toast.show({
                    type: "myCustom",
                    text1: "Account Created successfully",
                    text2: `Welcome ${usernameInput}`,
                    props: {
                        type: "success",
                        icon: UserRoundPlus,
                        invert: true,
                    },
                });
            }
        } catch (err) {
            Toast.show({
                type: "myCustom",
                text1: "Registration Error:",
                text2: err as string,
                props: {
                    type: "error",
                    icon: UserRoundX,
                },
            });
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async () => {
        if (!usernameInput.trim() || !passwordInput.trim()) {
            if (!usernameInput.trim() && passwordInput.trim()) {
                setError("Username is required");
                Toast.show({
                    type: "myCustom",
                    text2: "Username is Required",
                    props: {
                        type: "warning",
                        icon: FileUser,
                    },
                });
                return;
            } else if (usernameInput.trim() && !passwordInput.trim()) {
                setError("Password is required");
                Toast.show({
                    type: "myCustom",
                    text2: "Password is Required",
                    props: {
                        type: "warning",
                        icon: FileLock,
                    },
                });
                return;
            } else {
                setError("Username and password are required");
                Toast.show({
                    type: "myCustom",
                    text2: "Username and Password are Required",
                    props: {
                        type: "warning",
                        icon: IdCard,
                    },
                });
                return;
            }
        }
        try {
            setLoading(true);
            const newUser = await loginRefetch();

            if (newUser) {
                await setUsername(newUser.username);
                setUsernameInput("");
                setPasswordInput("");
                Toast.show({
                    type: "myCustom",
                    text1: "Logged in successfully!",
                    text2: `Welcome ${usernameInput}`,
                    props: {
                        type: "success",
                        icon: CircleCheck,
                    },
                });
            }
        } catch (err) {
            Toast.show({
                type: "myCustom",
                text1: "Login Error:",
                text2: err as string,
                props: {
                    type: "error",
                    icon: UserRoundSearch,
                },
            });
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        setLoading(true);
        await logout();
        Toast.show({
            type: "myCustom",
            text1: "Logged out successfully",
            text2: username ? `see you again ${username}` : undefined,
            props: {
                type: "success",
                icon: DoorClosedLocked,
                invert: true,
            },
        });
        setLoading(false);
    };

    return (
        <View className="bg-primary flex-1">
            <Image
                source={images.bg}
                className="flex-1 absolute w-full z-0"
                resizeMode="cover"
            />

            {/* 🔹 Logged in state */}
            {username ? (
                <View className="flex-col justify-center w-[90%] items-center mx-auto">
                    <Image source={icons.logo} className="mt-20 w-12 h-10" />
                    <View className="mt-20 bg-light-100/20 rounded-full p-4">
                        <User color="#ab8bff" size={80} />
                    </View>
                    <Text className="text-light-200 mt-10 text-2xl">
                        Welcome,{" "}
                        <Text className="text-light-100 text-3xl">
                            {username}
                        </Text>
                        !
                    </Text>
                    <Text className="text-center text-light-300 mt-4 text-lg">
                        You are logged in. Now you can find the saved movies in
                        the saved tab.
                    </Text>
                    <TouchableOpacity
                        className="bg-accent px-6 py-3 rounded-full mt-10 w-[75%] items-center"
                        onPress={() => router.push("/saved")}
                        disabled={loading}
                    >
                        <Text className="text-slate-800">Saved Movies</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        className="bg-accent px-6 py-3 rounded-full mt-5 w-[75%] items-center"
                        onPress={handleLogout}
                        disabled={loading}
                    >
                        <Text className="text-slate-800">Logout</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                /* 🔹 Register/Login form */
                <View className="flex-col justify-center w-[90%] items-center mx-auto">
                    <Image source={icons.logo} className="mt-20 w-12 h-10" />
                    <View className="mt-10 bg-light-100/20 rounded-full p-4">
                        <User color="#ab8bff" size={80} />
                    </View>
                    <Text className="text-light-200 mt-6 text-2xl">
                        {screen === "register"
                            ? "Create an account"
                            : "Login to your account"}
                    </Text>

                    {/* Username */}
                    <Text className="text-white mt-10 text-left w-full ml-16 text-xl">
                        Username
                    </Text>
                    <View className="flex-row w-[90%] bg-light-100 rounded-lg mt-1 items-center">
                        <User2
                            color="#374151"
                            style={{ marginLeft: 10 }}
                            size={22}
                        />
                        <TextInput
                            cursorColor={"#374151"}
                            placeholder="Enter your Username"
                            placeholderTextColor={"#374151"}
                            className="text-primary flex-1 ml-4 text-lg"
                            value={usernameInput}
                            onChangeText={setUsernameInput}
                            editable={!loading}
                        />
                    </View>

                    {/* Password */}
                    <Text className="text-white mt-6 text-left w-full ml-16 text-xl">
                        Password
                    </Text>
                    <View className="flex-row w-[90%] bg-light-100 rounded-lg mt-1 mb-5 items-center">
                        <Lock
                            color="#374151"
                            style={{ marginLeft: 10 }}
                            size={22}
                        />
                        <TextInput
                            secureTextEntry
                            textContentType="password"
                            cursorColor={"#374151"}
                            placeholder="Enter your Password"
                            placeholderTextColor={"#374151"}
                            className="text-primary flex-1 ml-4 text-lg"
                            value={passwordInput}
                            onChangeText={setPasswordInput}
                            editable={!loading}
                        />
                    </View>

                    {/* Error message */}
                    {error && (
                        <Text className="text-red-500 text-center">
                            {error}
                        </Text>
                    )}

                    {/* Submit */}
                    <TouchableOpacity
                        className={`bg-accent px-6 py-3 rounded-full w-[75%] items-center ${
                            error ? "mt-5" : "mt-10"
                        }`}
                        onPress={
                            screen === "register" ? handleRegister : handleLogin
                        }
                        disabled={loading}
                    >
                        <Text className="text-slate-800">
                            {screen === "register" ? "Create Account" : "Login"}
                        </Text>
                    </TouchableOpacity>

                    {/* Switch screen */}
                    <Text
                        className="text-light-200 mt-5 border-b border-light-200"
                        onPress={() => {
                            setScreen(
                                screen === "register" ? "login" : "register"
                            );
                            setError(null);
                        }}
                    >
                        {screen === "register"
                            ? "Already have an account? Login."
                            : "Don't have an account? Create one."}
                    </Text>
                </View>
            )}
        </View>
    );
};

export default Profile;
