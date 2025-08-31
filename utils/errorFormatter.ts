const formatError = (error: any): string => {
    if (error?.message) return error.message;
    if (typeof error === "string") return error;
    return "An unexpected error occurred";
};

export default formatError;