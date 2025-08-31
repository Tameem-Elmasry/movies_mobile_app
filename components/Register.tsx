import { Text, View } from "react-native";
import React from "react";

const saved = ({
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
            <Text>saved</Text>
        </View>
    );
};

export default saved;
