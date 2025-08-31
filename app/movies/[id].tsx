import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import useFetch from "@/services/useFetch";
import { fetchMovieDetails } from "@/services/api";
import { icons } from "@/constants/icons";
import {
    BookmarkMinus,
    BookmarkPlus,
    Bookmark,
    TriangleAlert,
    BookmarkCheck,
} from "lucide-react-native";
import { useUser } from "@/context/UserContext";
import { checkSaved, toggleSaveMovie } from "@/services/appwrite";
import Toast from "react-native-toast-message";

interface MovieInfoProps {
    label: string;
    value?: string | number | null;
}

const MovieInfo = ({ label, value }: MovieInfoProps) => (
    <View className="flex-col items-start justify-center mt-5">
        <Text className="text-light-200 font-normal text-sm">{label}</Text>
        <Text className="text-light-100 font-bold text-sm mt-2">
            {value ? value : "N/A"}
        </Text>
    </View>
);

const MovieDetails = () => {
    const router = useRouter();
    const { id } = useLocalSearchParams();
    const { data: movie } = useFetch(() => fetchMovieDetails(id as string));
    const { username } = useUser();

    const [isSaved, setIsSaved] = useState(false);

    const { refetch: reCheckSaved } = useFetch(
        () =>
            checkSaved({
                username: username!,
                id: movie!.id,
            }),
        false
    );

    useEffect(() => {
        const runCheck = async () => {
            if (username && movie?.id) {
                const result = await reCheckSaved();
                setIsSaved(result?.status === "saved");
            }
        };
        runCheck();
    }, [username, movie?.id]);

    let formattedMovie;

    if (movie) {
        formattedMovie = {
            release_date: movie.release_date,
            id: movie.id,
            title: movie.title,
            vote_average: movie.vote_average,
            poster_path: movie.poster_path!,
        };
    }

    const toggleSaved = async () => {
        if (username && movie) {
            const result = await toggleRefetch();
            setIsSaved(result?.status === "saved");
            Toast.show({
                type: "myCustom",
                text1: !isSaved
                    ? `Saved Movie ${movie.title}`
                    : `Unsaved Movie ${movie.title}`,
                text2: "Click here to Go to saved movies.",
                props: {
                    type: "success",
                    icon: !isSaved ? BookmarkPlus : BookmarkMinus,
                    onPress: () => router.push("/(tabs)/saved"),
                },
                visibilityTime: 1500,
            });
        } else {
            Toast.show({
                type: "myCustom",
                text1: "You Must have account to save",
                text2: "click here to create account or login",
                props: {
                    type: "error",
                    icon: TriangleAlert,
                    onPress: () => {
                        router.push("/(tabs)/profile");
                    },
                },
                visibilityTime: 2000,
            });
        }
    };

    const { refetch: toggleRefetch } = useFetch(
        () => toggleSaveMovie({ movie: formattedMovie!, username: username! }),
        false
    );

    return (
        <View className="bg-primary flex-1">
            <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
                <View>
                    <Image
                        source={{
                            uri: `https://image.tmdb.org/t/p/w500${movie?.poster_path}`,
                        }}
                        className="w-[89%] mx-auto mt-5 h-[450px] rounded-lg shadow-2xl shadow-accent"
                        resizeMode="stretch"
                    />
                </View>
                <View className="flex-col items-start justify-center mt-5 px-5">
                    <Text className="text-white font-bold text-xl">
                        {movie ? movie.title : "loading..."}
                    </Text>
                    <View className="flex-row justify-between items-center w-full">
                        <View>
                            <View className="flex-row items-center mt-2 gap-x-1">
                                <Text className="text-light-200 text-sm">
                                    {movie
                                        ? movie.release_date.split("-")[0]
                                        : "Year Loading..."}
                                </Text>
                                <Text className="text-light-200 text-sm">
                                    {movie
                                        ? movie.runtime + "m"
                                        : "Period Loading..."}
                                </Text>
                            </View>
                            <View className="flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2">
                                <Image source={icons.star} className="size-4" />
                                <Text className="text-white font-bold text-sm">
                                    {movie
                                        ? Math.round(movie.vote_average ?? 0) +
                                          "/10"
                                        : "Ratings Loading..."}
                                </Text>
                                <Text className="text-light-200 text-sm">
                                    {movie
                                        ? `(${movie.vote_count} votes)`
                                        : "Loading..."}
                                </Text>
                            </View>
                        </View>
                        <TouchableOpacity
                            className="ml-auto mr-5"
                            onPress={toggleSaved}
                        >
                            {isSaved ? (
                                // MO FIX THIS ICON
                                <BookmarkCheck
                                    size={40}
                                    strokeWidth={1.5}
                                    color={"black"}
                                    fill={"#AB8BFF"}
                                />
                            ) : (
                                <Bookmark
                                    size={40}
                                    strokeWidth={1.5}
                                    color={"#AB8BFF"}
                                    fill={"none"}
                                />
                            )}
                        </TouchableOpacity>
                    </View>
                    <MovieInfo
                        label="Overview"
                        value={movie ? movie.overview : "Overview Loading..."}
                    />
                    <MovieInfo
                        label="Genres"
                        value={
                            movie
                                ? movie.genres.map((g) => g.name).join(" - ")
                                : "Genres Loading..."
                        }
                    />
                    <View className="flex-row justify-between w-1/2">
                        <MovieInfo
                            label="Budget"
                            value={
                                movie
                                    ? `$${movie.budget / 1_000_000} million`
                                    : "Budget Loading..."
                            }
                        />
                        <MovieInfo
                            label="Revenue"
                            value={
                                movie
                                    ? `$${movie.revenue / 1_000_000} million`
                                    : "Revenue Loading..."
                            }
                        />
                    </View>
                    <MovieInfo
                        label="Production Companies"
                        value={
                            movie
                                ? movie.production_companies
                                      .map((c) => c.name)
                                      .join(" - ")
                                : "Companies Loading..."
                        }
                    />
                </View>
            </ScrollView>
            <TouchableOpacity
                className="py-3.5 flex flex-row items-center justify-center z-50 absolute bottom-5 left-0 right-0 mx-5 bg-accent rounded-lg"
                onPress={router.back}
            >
                <Image
                    source={icons.arrow}
                    className="size-5 mr-1 mt-0.5 rotate-180"
                    tintColor="#fff"
                />
                <Text className="text-white font-semibold text-base">
                    Go Back
                </Text>
            </TouchableOpacity>
        </View>
    );
};

export default MovieDetails;
