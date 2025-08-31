import React, {
    createContext,
    useContext,
    useEffect,
    useState,
    ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type UserContextType = {
    username: string | null;
    setUsername: (username: string | null) => Promise<void>;
    logout: () => Promise<void>;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
    const [username, setUsernameState] = useState<string | null>(null);

    const setUsername = async (newUsername: string | null) => {
        setUsernameState(newUsername);
        if (newUsername) {
            await AsyncStorage.setItem("username", newUsername);
        } else {
            await AsyncStorage.removeItem("username");
        }
    };

    const logout = async () => {
        await AsyncStorage.removeItem("username");
        setUsernameState(null);
    };

    useEffect(() => {
        const loadUser = async () => {
            const savedUsername = await AsyncStorage.getItem("username");
            if (savedUsername) setUsernameState(savedUsername);
        };
        loadUser();
    }, []);

    return (
        <UserContext.Provider value={{ username, setUsername, logout }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) throw new Error("useUser must be user inside UserProvider");
    return context;
};
