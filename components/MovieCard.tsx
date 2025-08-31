import { Text, TouchableOpacity, Image, StyleSheet, View } from "react-native";
import React from "react";
import { Link } from "expo-router";
import { icons } from "@/constants/icons";

const styles = StyleSheet.create({
    cover: {
        width: "100%",
        height: 150,
        borderRadius: 7,
    },
    imageContainer: {
        width: "30%",
    },
    movieText: {
        fontSize: 8,
        marginTop: 5,
        color: "white",
        fontWeight: "bold",
    },
});

const MovieCard = ({
    id,
    poster_path,
    title,
    vote_average,
    release_date,
}: Movie | SavedMovie) => {
    return (
        <Link href={`/movies/${id}`} asChild>
            <TouchableOpacity style={styles.imageContainer}>
                <Image
                    source={{
                        uri: poster_path
                            ? `https://image.tmdb.org/t/p/w500${poster_path}`
                            : `https://placehold.co/600x400/1a1a1a/ffffff.png`,
                    }}
                    style={styles.cover}
                    resizeMode="cover"
                />
                <Text style={styles.movieText} numberOfLines={1}>
                    {title}
                </Text>
                <View className="flex-row items-center justify-between">
                    <Text className="text-xs text-light-300 font-medium mt-1">
                        {release_date?.split("-")[0]}
                    </Text>
                    <View
                        className="flex-row items-center"
                        style={{
                            gap: 3,
                            alignItems: "center",
                        }}
                    >
                        <Image
                            source={icons.star}
                            style={{ width: 12, height: 12 }}
                        />
                        <Text
                            className="text-white"
                            style={{ fontWeight: "bold", fontSize: 12 }}
                        >
                            {Math.round(vote_average / 2)}
                        </Text>
                    </View>
                    <Text className="text-xs font-medium text-light-300 uppercase mr-1">
                        Movie
                    </Text>
                </View>
            </TouchableOpacity>
        </Link>
    );
};

export default MovieCard;
