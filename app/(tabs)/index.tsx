import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import TrendingCard from "@/components/TrendingCard";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { useUser } from "@/context/UserContext";
import { fetchMovies } from "@/services/api";
import { getTrendingMovies } from "@/services/appwrite";
import useFetch from "@/services/useFetch";
import { useRouter } from "expo-router";
import {
    ActivityIndicator,
    FlatList,
    Image,
    ScrollView,
    Text,
    View,
} from "react-native";

export default function Index() {

    const router = useRouter();
    const { username } = useUser();

    const {
        data: trendingMovies,
        isLoading: trendingLoading,
        error: trendingError,
    } = useFetch(getTrendingMovies);

    const {
        data: movies,
        isLoading: moviesLoading,
        error: moviesError,
    } = useFetch(() => fetchMovies({ query: "" }));

    return (
        <View className="flex-1 bg-primary">
            <Image source={images.bg} className="absolute w-full z-0" />

            <ScrollView
                className="flex-1 px-5"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
            >
                <Image
                    source={icons.logo}
                    className="w-12 h-10 mt-20 mb-5 mx-auto"
                />

                {moviesLoading || trendingLoading ? (
                    <ActivityIndicator
                        size="large"
                        color="#bda5fe"
                        className="mt-10 self-center"
                    />
                ) : moviesError || trendingError ? (
                    <Text>Error: {moviesError || trendingError}</Text>
                ) : (
                    <View className="flex-1 mt-5">
                        {username && (
                            <Text
                                style={{ marginBottom: 20 }}
                                className="text-white text-center mb-10 text-2xl"
                            >
                                Welcome,{" "}
                                <Text className="text-accent text-3xl">
                                    {username}
                                </Text>
                            </Text>
                        )}

                        <SearchBar
                            onPress={() => router.push("/search")}
                            placeholder="Search for a movie"
                        />

                        {trendingMovies && (
                            <>
                                <View className="mt-10">
                                    <Text className="text-xl text-white font-bold mb-3">
                                        Trending Movies
                                    </Text>
                                </View>
                                <FlatList
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    ItemSeparatorComponent={() => (
                                        <View className="w-4" />
                                    )}
                                    className="mb-4 mt-3"
                                    data={trendingMovies}
                                    renderItem={({ item, index }) => (
                                        <TrendingCard
                                            movie={item}
                                            index={index}
                                        />
                                    )}
                                    keyExtractor={(item) =>
                                        item.movie_id.toString()
                                    }
                                />
                            </>
                        )}

                        <>
                            <Text className="mt-6 text-white text-xl font-bold">
                                Latest Movies
                            </Text>

                            <FlatList
                                data={movies}
                                renderItem={({ item }) => (
                                    <MovieCard {...item} />
                                )}
                                keyExtractor={(item) => item.id.toString()}
                                numColumns={3}
                                columnWrapperStyle={{
                                    justifyContent: "flex-start",
                                    gap: 20,
                                    paddingRight: 5,
                                    marginBottom: 15,
                                }}
                                scrollEnabled={false}
                                className="mt-4 pb-32"
                            />
                        </>
                    </View>
                )}
            </ScrollView>
        </View>
    );
}
