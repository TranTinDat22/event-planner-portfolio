export const saveUserToLocalStorage = (user: any) => {
  localStorage.setItem("user", JSON.stringify(user));
};

export const getUserFromLocalStorage = (): any | null => {
  try {
    const userData = localStorage.getItem("user");
    if (!userData) return null;

    const parsed = JSON.parse(userData);
    // Validate basic user structure
    return parsed &&
      typeof parsed === "object" &&
      "_id" in parsed &&
      "email" in parsed
      ? parsed
      : null;
  } catch (error) {
    console.error("Failed to parse user data from localStorage:", error);
    localStorage.removeItem("user"); // Clean up invalid data
    return null;
  }
};

export const removeUserFromLocalStorage = () => {
  localStorage.removeItem("user");
};
