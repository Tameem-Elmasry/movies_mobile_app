import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { LucideIcon } from "lucide-react-native";

type Props = {
    text1?: string;
    text2?: string;
    props: {
        type?: "success" | "error" | "info" | "warning";
        icon?: LucideIcon;
        onPress?: () => void;
        invert?: boolean;
    };
};

const CustomToast = ({ text1, text2, props }: Props) => {
    let backgroundColor = "#064E3B",
        text1Color = "#14532D",
        text2Color = "#16A34A",
        strokeColor = backgroundColor,
        fillColor = text1Color;

    const handlePress = () => {
        if (props?.onPress) {
            props.onPress();
        }
    };

    const Icon = props.icon;

    if (props.type === "success") {
        backgroundColor = "#BBF7D0";
        text1Color = "#14532D";
        text2Color = "#16A34A";
        strokeColor = props.invert ? text1Color : backgroundColor;
        fillColor = props.invert ? backgroundColor : text1Color;
    }
    if (props.type === "error") {
        backgroundColor = "#f4e8e8";
        text1Color = "#9D1C1D";
        text2Color = "#C26D6D";
        strokeColor = backgroundColor;
        fillColor = text1Color;
    }
    if (props.type === "info") {
        backgroundColor = "#FCA5A5";
        text1Color = "7F1D1D";
        text2Color = "DC2626";
        strokeColor = backgroundColor;
        fillColor = text1Color;
    }

    if (props.type === "warning") {
        backgroundColor = "#fcf6e8";
        text1Color = "#cfa627";
        text2Color = "#966E11";
        strokeColor = text1Color;
        fillColor = "none";
    }

    return (
        <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
            <View
                style={{
                    backgroundColor: backgroundColor || "white",
                    paddingRight: 20,
                    paddingLeft: 10,
                    gap: 15,
                    paddingVertical: 10,
                    borderRadius: 20,
                    justifyContent: "space-evenly",
                    alignItems: "center",
                }}
                className="flex-row"
            >
                {Icon && (
                    <Icon
                        size={32}
                        strokeWidth={1.2}
                        fill={fillColor}
                        stroke={strokeColor}
                    />
                )}
                <View>
                    {text1 && (
                        <Text
                            style={{
                                fontSize: 16,
                                fontWeight: "900",
                                color: text1Color,
                                maxWidth: 220,
                            }}
                            numberOfLines={1}
                            ellipsizeMode="tail"
                        >
                            {text1}
                        </Text>
                    )}
                    {text2 ? (
                        <Text style={{ fontSize: 12, color: text2Color }}>
                            {text2}
                        </Text>
                    ) : null}
                </View>
            </View>
        </TouchableOpacity>
    );
};

export default CustomToast;
