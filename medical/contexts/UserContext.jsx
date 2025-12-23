import { createContext, useState } from "react";
import { account, ID, databases, DATABASE_ID, COLLECTIONS } from "../lib/appwrite";
import { useEffect } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
    const [user, setUser] = useState(null);
    const [userProfile, setUserProfile] = useState(null);
    const [authChecked, setAuthChecked] = useState(false);

    async function register(email, password, name, userType = "patient", specialization = "Patient") {
        try {
            const userId = ID.unique();

            console.log("🔄 Creating auth account...");
            // Create auth account
            await account.create(userId, email, password, name);

            console.log("✅ Auth account created, logging in...");

            // Login first to get session
            await account.createEmailPasswordSession(email, password);
            const currentUser = await account.get();

            console.log("✅ Logged in, creating user profile...");

            // Prepare user data - ALWAYS include specialization
            const userData = {
                userId: userId,
                email,
                name,
                userType,
                specialization: userType === "doctor" ? specialization : "Patient", // Always include specialization
                createdAt: new Date().toISOString(),
            };

            // Now create document with authenticated session
            const userProfile = await databases.createDocument(DATABASE_ID, COLLECTIONS.USERS, userId, userData);

            console.log("✅ User profile created");

            // Update state
            setUser(currentUser);
            setUserProfile(userProfile);

            console.log("✅ Registration completed");
            return { success: true, user: currentUser, profile: userProfile };
        } catch (error) {
            console.log("Registration error: ", error.message);

            // Simplified cleanup - just delete session
            try {
                await account.deleteSession("current");
            } catch (cleanupError) {
                console.log("Cleanup error:", cleanupError.message);
            }
            throw error;
        }
    }

    async function login(email, password) {
        try {
            // First, try to delete any existing session to avoid conflicts
            try {
                await account.deleteSession("current");
            } catch (deleteError) {
                // It's okay if no session exists to delete
                console.log("No existing session to delete");
            }

            console.log("🔄 Creating new session...");
            // Create new session
            await account.createEmailPasswordSession(email, password);
            const accountUser = await account.get();

            console.log("✅ Session created, fetching user profile...");
            // Get user profile from database
            try {
                const userProfile = await databases.getDocument(DATABASE_ID, COLLECTIONS.USERS, accountUser.$id);

                setUser(accountUser);
                setUserProfile(userProfile);
                return { success: true, user: accountUser, profile: userProfile };
            } catch (profileError) {
                console.log("❌ User profile not found, creating one...");
                console.log("Profile error details:", profileError);

                // If user profile doesn't exist, create it WITH specialization
                if (profileError.code === 404 || profileError.message.includes("not found")) {
                    const newUserProfile = await databases.createDocument(DATABASE_ID, COLLECTIONS.USERS, accountUser.$id, {
                        userId: accountUser.$id,
                        email: accountUser.email,
                        name: accountUser.name || accountUser.email.split("@")[0],
                        userType: "patient",
                        specialization: "Patient", // Add this required field
                    });

                    setUser(accountUser);
                    setUserProfile(newUserProfile);
                    return { success: true, user: accountUser, profile: newUserProfile };
                } else {
                    throw profileError;
                }
            }
        } catch (error) {
            console.log("Login error: ", error.message);
            throw error;
        }
    }

    async function logout() {
        try {
            console.log("🔄 Logging out...");
            await account.deleteSession("current");
            setUser(null);
            setUserProfile(null);
            console.log("✅ Logout successful");
            // Note: The router redirect will be handled by the auth checks in the components
        } catch (error) {
            console.log("❌ Logout error:", error.message);
            // Even if there's an error, clear local state
            setUser(null);
            setUserProfile(null);
        }
    }

    async function getInitialUserValue() {
        try {
            const accountUser = await account.get();

            try {
                const userProfile = await databases.getDocument(DATABASE_ID, COLLECTIONS.USERS, accountUser.$id);
                setUser(accountUser);
                setUserProfile(userProfile);
            } catch (profileError) {
                console.log("User profile not found on initial check:", profileError.message);
                // Don't create profile here, let login handle it
                setUser(null);
                setUserProfile(null);
            }
        } catch (error) {
            setUser(null);
            setUserProfile(null);
        } finally {
            setAuthChecked(true);
        }
    }

    useEffect(() => {
        getInitialUserValue();
    }, []);

    return (
        <UserContext.Provider
            value={{
                user,
                userProfile,
                register,
                login,
                logout,
                authChecked,
                isPatient: userProfile?.userType === "patient",
                isDoctor: userProfile?.userType === "doctor",
            }}
        >
            {children}
        </UserContext.Provider>
    );
}
