/**
 * Converts a File object to a Base64-encoded string or ArrayBuffer.
 * @param file - The file to convert.
 * @returns A promise that resolves with the Base64 string (data URL), ArrayBuffer, or null.
 */
export function convertToBase64(file: File): Promise<string | ArrayBuffer | null> {
    return new Promise((resolve, reject) => {
        const fileReader = new FileReader(); // Create a new FileReader instance
        fileReader.readAsDataURL(file); // Start reading the file as a data URL (Base64)
        fileReader.onload = () => resolve(fileReader.result); // Resolve promise when reading is complete
        fileReader.onerror = (error) => reject(error); // Reject promise if an error occurs
    });
}