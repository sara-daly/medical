// lib/appwrite.js
import { Client, Account, ID, Databases, Query, Permission, Role } from "react-native-appwrite";

const client = new Client();

client.setEndpoint("https://fra.cloud.appwrite.io/v1").setProject("690b1ea60004e0b33f18").setPlatform("com.medical.io");

const account = new Account(client);
const databases = new Databases(client);

export { client, account, databases, ID, Query, Permission, Role };

// Database and Collection IDs - you'll need to create these in Appwrite
export const DATABASE_ID = "690d03510002080d738a";
export const COLLECTIONS = {
    USERS: "users",
    CONSULTATIONS: "consultations",
    MESSAGES: "messages",
};
