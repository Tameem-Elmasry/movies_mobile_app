import { Text, View } from "react-native";
import React from "react";

const Login = ({
    onSubmit,
    loading,
    setLoading,
}: {
    onSubmit: () => Promise<void>;
    loading: boolean;
    setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
    return (
        <View>
            <Text>Login</Text>
        </View>
    );
};

export default Login;
