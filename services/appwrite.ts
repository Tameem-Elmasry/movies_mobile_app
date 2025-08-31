// @ Track searches made by the user
import handleError from "@/utils/errorHandler";
import { Client, Databases, ID, Query } from "react-native-appwrite";

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const METRICS_COLLECTION_ID =
    process.env.EXPO_PUBLIC_APPWRITE_METRICS_COLLECTION_ID!;
const USERS_COLLECTION_ID =
    process.env.EXPO_PUBLIC_APPWRITE_USERS_COLLECTION_ID!;
const SAVED_COLLECTION_ID =
    process.env.EXPO_PUBLIC_APPWRITE_SAVED_COLLECTION_ID!;

const client = new Client()
    .setEndpoint("https://cloud.appwrite.io/v1")
    .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

const database = new Databases(client);

export const updateSearchCount = async (query: string, movie: Movie) => {
    try {
        const result = await database.listDocuments(
            DATABASE_ID,
            METRICS_COLLECTION_ID,
            [Query.equal("searchTerm", query)]
        );
        if (result.documents.length > 0) {
            const existingMovie = result.documents[0];
            await database.updateDocument(
                DATABASE_ID,
                METRICS_COLLECTION_ID,
                existingMovie.$id,
                {
                    count: existingMovie.count + 1,
                }
            );
        } else {
            await database.createDocument(
                DATABASE_ID,
                METRICS_COLLECTION_ID,
                ID.unique(),
                {
                    searchTerm: query,
                    movie_id: movie.id,
                    count: 1,
                    title: movie.title,
                    poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
                }
            );
        }
    } catch (error) {
        handleError(error, "Update Search Count Endpoint");
    }
};

export const getTrendingMovies = async (): Promise<
    TrendingMovie[] | undefined
> => {
    try {
        const result = await database.listDocuments(
            DATABASE_ID,
            METRICS_COLLECTION_ID,
            [Query.limit(5), Query.orderDesc("count")]
        );

        return result.documents as unknown as TrendingMovie[];
    } catch (error) {
        handleError(error, "Get Trending Movies Endpoint");
    }
};

// USER FUNCTIONS

export const register = async ({ username, password }: User) => {
    try {
        const existing = await database.listDocuments(
            DATABASE_ID,
            USERS_COLLECTION_ID,
            [Query.equal("username", username)]
        );

        if (existing.documents.length > 0) {
            throw new Error("User name already taken");
        }

        const newUser = await database.createDocument(
            DATABASE_ID,
            USERS_COLLECTION_ID,
            ID.unique(),
            {
                username,
                password,
            }
        );
        console.log(newUser, "has been created");
        return newUser;
    } catch (error) {
        handleError(error, "Register Endpoint");
    }
};

export const login = async ({ username, password }: User) => {
    try {
        const result = await database.listDocuments(
            DATABASE_ID,
            USERS_COLLECTION_ID,
            [
                Query.equal("username", username),
                Query.equal("password", password),
            ]
        );

        if (result.documents.length > 0) {
            return result.documents[0];
        } else {
            throw new Error("Invalid Credentials");
        }
    } catch (error) {
        handleError(error, "Login Endpoint");
    }
};

export const getUserSavedMovies = async (
    username: string
): Promise<SavedMovie[] | undefined> => {
    try {
        const movies_result = await database.listDocuments(
            DATABASE_ID,
            SAVED_COLLECTION_ID,
            [Query.contains("users", username)]
        );
        const movies =
            movies_result.documents.length > 0
                ? movies_result.documents.map((movie) => ({
                      release_date: movie.release_date,
                      id: movie.id,
                      title: movie.title,
                      vote_average: movie.vote_average,
                      poster_path: movie.poster_path,
                  }))
                : [];
        return movies;
    } catch (error) {
        handleError(error, "Get user saved Movies Endpoint");
    }
};

// SAVED MOVIES FUNCTIONS

export const toggleSaveMovie = async ({
    movie,
    username,
}: {
    movie: SavedMovie;
    username: string;
}) => {
    try {
        const result = await database.listDocuments(
            DATABASE_ID,
            SAVED_COLLECTION_ID,
            [
                Query.contains("users", username),
                Query.equal("id", movie.id),
            ]
        );

        if (result.documents.length === 0) {
            const existingMovie = await database.listDocuments(
                DATABASE_ID,
                SAVED_COLLECTION_ID,
                [Query.equal("id", movie.id)]
            );
            if (existingMovie.documents.length > 0) {
                await database.updateDocument(
                    DATABASE_ID,
                    SAVED_COLLECTION_ID,
                    existingMovie.documents[0].$id,
                    {
                        users: [...existingMovie.documents[0].users, username],
                    }
                );
            } else {
                await database.createDocument(
                    DATABASE_ID,
                    SAVED_COLLECTION_ID,
                    ID.unique(),
                    {
                        ...movie,
                        vote_average: Number(movie.vote_average.toFixed(0)),
                        id: movie.id,
                        users: [username],
                    }
                );
            }
            return { status: "saved" };
        } else {
            const newUsers = result.documents[0].users.filter(
                (user: string) => user !== username
            );
            if (newUsers.length > 0) {
                await database.updateDocument(
                    DATABASE_ID,
                    SAVED_COLLECTION_ID,
                    result.documents[0].$id,
                    {
                        users: newUsers,
                    }
                );
            } else {
                await database.deleteDocument(
                    DATABASE_ID,
                    SAVED_COLLECTION_ID,
                    result.documents[0].$id
                );
            }
            return { status: "removed" };
        }
    } catch (error) {
        handleError(error, "Toggle saved movie Endpoint");
    }
};

export const checkSaved = async ({
    username,
    id,
}: {
    username: string;
    id: number;
}) => {
    try {
        if (!username || !id) return { status: "unsaved" };

        const movies_result = await database.listDocuments(
            DATABASE_ID,
            SAVED_COLLECTION_ID,
            [Query.contains("users", username), Query.equal("id", id)]
        );

        return {
            status: movies_result.documents.length > 0 ? "saved" : "unsaved",
        };
    } catch (error) {
        handleError(error, "Check saved Endpoint");
    }
};
