import formatError from "./errorFormatter";

const handleError = (error: unknown, context: string) => {
    const message = formatError(error);
    console.log(`${context} Error: ${message}`);
    throw new Error(message);
};

export default handleError;
