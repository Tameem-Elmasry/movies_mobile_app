import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import React from "react";
import { Link } from "expo-router";
import MaskedView from "@react-native-masked-view/masked-view";
import { images } from "@/constants/images";

const styles = StyleSheet.create({
    cover: {
        width: "100%",
        height: 150,
        borderRadius: 7,
    },
    movieText: {
        fontSize: 14,
        marginTop: 8,
        color: "white",
        fontWeight: "bold",
    },
});

const TrendingCard = ({
    movie: { movie_id, title, poster_url },
    index,
}: TrendingCardProps) => {
    return (
        <Link href={`/movies/${movie_id}`} asChild>
            <TouchableOpacity className="w-32 relative pl-5">
                <Image
                    source={{ uri: poster_url }}
                    style={styles.cover}
                    resizeMode="cover"
                />

                <View
                    style={{
                        left: -3,
                        bottom: 3,
                        position: "absolute",
                    }}
                >
                    <MaskedView
                        maskElement={
                            <Text className="font-bold text-white text-6xl">
                                {index + 1}
                            </Text>
                        }
                    >
                        <Image
                            source={images.rankingGradient}
                            style={{ width: 100, height: 60 }}
                            resizeMode="cover"
                        />
                    </MaskedView>
                </View>

                <Text style={styles.movieText} numberOfLines={2}>
                    {title}
                </Text>
            </TouchableOpacity>
        </Link>
    );
};

export default TrendingCard;
