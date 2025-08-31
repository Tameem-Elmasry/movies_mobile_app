import {
    ActivityIndicator,
    FlatList,
    Image,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import React, { useCallback, useEffect } from "react";
import { images } from "@/constants/images";
import MovieCard from "@/components/MovieCard";
import { getUserSavedMovies } from "@/services/appwrite";
import useFetch from "@/services/useFetch";
import { useUser } from "@/context/UserContext";
import { icons } from "@/constants/icons";
import { router, useFocusEffect } from "expo-router";

const Saved = () => {
    const { username } = useUser();

    useFocusEffect(
        useCallback(() => {
            if (username) {
                loadMovies();
            }
        }, [username])
    );

    const {
        data: movies,
        isLoading: moviesLoading,
        error: moviesError,
        refetch: loadMovies,
    } = useFetch(() => getUserSavedMovies(username!), false);

    return (
        <View className="bg-primary flex-1">
            <Image
                source={images.bg}
                className="flex-1 absolute w-full z-0"
                resizeMode="cover"
            />
            {username && (
                <FlatList
                    data={movies}
                    renderItem={({ item }) => <MovieCard {...item} />}
                    keyExtractor={(item) => item.id.toString()}
                    numColumns={3}
                    style={{ paddingHorizontal: 10 }}
                    className="pb-32 mt-10"
                    contentContainerStyle={{
                        paddingBottom: 100,
                        paddingRight: 10,
                    }}
                    ListHeaderComponent={
                        <>
                            <View className="w-full flex-row justify-center mt-10 items-center">
                                <Image
                                    source={icons.logo}
                                    className="w-12 h-10"
                                />
                            </View>
                            <Text className="mb-5 mt-10 text-center text-xl text-light-300">
                                Here are you Saved videos,{" "}
                                <Text className="text-accent">{username}</Text>
                            </Text>
                            {moviesLoading && (
                                <ActivityIndicator
                                    size="large"
                                    color="#bda5fe"
                                    className="my-3"
                                />
                            )}

                            {moviesError && (
                                <Text className="text-red-500 px-5 my-3">{`Error: ${moviesError}`}</Text>
                            )}
                        </>
                    }
                    ListEmptyComponent={
                        !moviesLoading && !moviesError ? (
                            <View className="mt-20 px-5">
                                <Text className="text-center text-xl text-gray-500">
                                    There are no Saved movies yet, Save a movie
                                    to find it here
                                </Text>
                                <TouchableOpacity
                                    className="mx-auto bg-accent px-6 py-3 rounded-full mt-10 items-center"
                                    onPress={() => router.push("/")}
                                >
                                    <Text className="text-slate-800">
                                        Home Page
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    className="mx-auto bg-accent px-6 py-3 rounded-full mt-5 items-center"
                                    onPress={() => router.push("/search")}
                                >
                                    <Text className="text-slate-800">
                                        Search for a movie
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        ) : null
                    }
                    columnWrapperStyle={{
                        justifyContent: "flex-start",
                        gap: 20,
                        marginBottom: 15,
                    }}
                />
            )}
            {!username && (
                <>
                    <View className="w-full flex-row justify-center mt-20 items-center">
                        <Image source={icons.logo} className="w-12 h-10" />
                    </View>
                    <Text className="text-center text-xl w-[90%] mx-auto text-gray-500 mt-20">
                        You must have an account to save movies and find it
                        here.
                    </Text>
                    <TouchableOpacity
                        onPress={() => router.push("/profile")}
                        className="bg-accent px-6 py-3 rounded-full mt-10 w-[75%] items-center mx-auto"
                    >
                        <Text className="text-lg mt-1 text-primary">
                            Create Account / Login
                        </Text>
                    </TouchableOpacity>
                </>
            )}
        </View>
    );
};

export default Saved;
