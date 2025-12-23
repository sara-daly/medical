
// import React, { useEffect, useState, useRef } from "react";
// import {
//   StyleSheet,
//   FlatList,
//   TextInput,
//   KeyboardAvoidingView,
//   Platform,
//   Alert,
//   ActivityIndicator,
//   View,
//   Text,
//   TouchableOpacity,
// } from "react-native";
// import { useLocalSearchParams, useRouter } from "expo-router";
// import { Ionicons } from "@expo/vector-icons";
// import { useUser } from "../../hooks/useUser";
// import { databases, ID, DATABASE_ID, COLLECTIONS, Query } from "../../lib/appwrite";

// /*
//   Different approach:
//   - Module-level in-memory cache (no external packages).
//   - Robust retry on targeted query, full-scan fallback.
//   - Optimistic UI for sends and reconciliation.
//   - Polling as backup.
// */

// // ---------- Module-level cache (persists while app process runs) ----------
// const CHAT_CACHE = {}; // { [consultationId]: [messageObjs...] }

// // ---------- Utility helpers ----------
// const wait = (ms) => new Promise((res) => setTimeout(res, ms));

// async function retryAsync(fn, attempts = 3, delay = 400) {
//   let lastErr;
//   for (let i = 0; i < attempts; i++) {
//     try {
//       return await fn();
//     } catch (err) {
//       lastErr = err;
//       if (i < attempts - 1) await wait(delay);
//       delay *= 1.5;
//     }
//   }
//   throw lastErr;
// }

// function dedupeAndSortMessages(msgs) {
//   const map = new Map();
//   for (const m of msgs) {
//     const id = m.$id || `${m.senderId || "unknown"}|${m.message || ""}|${m.$createdAt || m.createdAt || ""}`;
//     if (!map.has(id)) map.set(id, m);
//   }
//   const out = Array.from(map.values()).sort((a, b) => new Date(a.$createdAt) - new Date(b.$createdAt));
//   return out;
// }

// // ---------- Component ----------
// const Chat = () => {
//   const [messages, setMessages] = useState([]);
//   const [newMessage, setNewMessage] = useState("");
//   const [sending, setSending] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const params = useLocalSearchParams();
//   const router = useRouter();
//   const { userProfile, authChecked } = useUser();
//   const flatListRef = useRef(null);
//   const pollRef = useRef(null);

//   const consultationId = params.consultationId;
//   const doctorName = params.doctorName || "Doctor";
//   const patientName = params.patientName || "Patient";

//   // Auto-scroll on message change
//   useEffect(() => {
//     if (messages.length > 0 && flatListRef.current) {
//       setTimeout(() => {
//         try {
//           flatListRef.current?.scrollToEnd({ animated: true });
//         } catch (e) {}
//       }, 120);
//     }
//   }, [messages]);

//   // Start process when consultationId is available and authChecked (if provided)
//   useEffect(() => {
//     if (!consultationId) {
//       Alert.alert("Error", "No consultation ID provided.");
//       setLoading(false);
//       return;
//     }

//     if (typeof authChecked !== "undefined" && !authChecked) {
//       // wait for authentication check (avoid races)
//       return;
//     }

//     // show module cache immediately if present
//     const cached = CHAT_CACHE[consultationId];
//     if (Array.isArray(cached) && cached.length > 0) {
//       setMessages(cached);
//       setLoading(false);
//     }

//     // Load fresh messages and start polling
//     let mounted = true;
//     (async () => {
//       await loadMessagesPipeline();
//       if (!mounted) return;
//       startPolling();
//     })();

//     return () => {
//       mounted = false;
//       stopPolling();
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [consultationId, userProfile, authChecked]);

//   // Polling helpers
//   const startPolling = () => {
//     stopPolling();
//     pollRef.current = setInterval(() => {
//       loadMessagesPipeline().catch((e) => console.warn("poll err", e));
//     }, 2000);
//   };
//   const stopPolling = () => {
//     if (pollRef.current) {
//       clearInterval(pollRef.current);
//       pollRef.current = null;
//     }
//   };

//   // The "different" load pipeline: targeted + retries -> fallback full-scan -> cache -> state
//   const loadMessagesPipeline = async () => {
//     if (!consultationId) {
//       setLoading(false);
//       return;
//     }

//     // wait for login/session if userProfile is required for visibility; proceed anyway after small wait
//     if (!userProfile) {
//       // small grace wait for userProfile if it may appear soon
//       await wait(250);
//     }

//     setLoading(true);
//     try {
//       // 1) Try targeted query with retries
//       let docs = [];
//       try {
//         const attemptTargeted = async () => {
//           return await databases.listDocuments(DATABASE_ID, COLLECTIONS.MESSAGES, [
//             Query.equal("consultationId", consultationId),
//             Query.orderAsc("$createdAt"),
//           ]);
//         };
//         const response = await retryAsync(attemptTargeted, 3, 350);
//         if (response && Array.isArray(response.documents) && response.documents.length > 0) {
//           docs = response.documents;
//           console.log("✅ load: targeted query success, count:", docs.length);
//         } else {
//           console.log("ℹ️ load: targeted query returned zero docs");
//         }
//       } catch (tErr) {
//         console.warn("⚠️ targeted query failed after retries:", tErr?.message || tErr);
//       }

//       // 2) If targeted returned nothing, do a full-scan fallback
//       if (!docs || docs.length === 0) {
//         try {
//           const allResp = await databases.listDocuments(DATABASE_ID, COLLECTIONS.MESSAGES);
//           const allDocs = Array.isArray(allResp.documents) ? allResp.documents : [];
//           docs = allDocs.filter((m) => {
//             // handle numeric/string mismatches defensively
//             return String(m.consultationId) === String(consultationId);
//           });
//           console.log("✅ load: fallback full-scan result:", docs.length);
//         } catch (fErr) {
//           console.error("❌ load: fallback full-scan failed:", fErr?.message || fErr);
//         }
//       }

//       // 3) If still no docs, but module cache exists, keep it; otherwise show empty state
//       let final = [];
//       if (docs && docs.length > 0) {
//         final = dedupeAndSortMessages(docs);
//         CHAT_CACHE[consultationId] = final;
//         setMessages(final);
//       } else if (Array.isArray(CHAT_CACHE[consultationId]) && CHAT_CACHE[consultationId].length > 0) {
//         final = CHAT_CACHE[consultationId];
//         setMessages(final);
//         console.log("ℹ️ load: using module cache (no server docs found)");
//       } else {
//         setMessages([]);
//         console.log("ℹ️ load: no messages found");
//       }
//     } catch (err) {
//       console.error("❌ loadMessagesPipeline error:", err?.message || err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // sendMessage with optimistic UI and multiple createDocument strategies + reconcilation
//   const sendMessage = async () => {
//     if (!newMessage.trim() || sending || !consultationId) return;
//     if (!userProfile) {
//       Alert.alert("Error", "You must be logged in to send messages.");
//       return;
//     }

//     setSending(true);
//     const messageId = ID.unique();
//     const nowISO = new Date().toISOString();

//     const messageData = {
//       consultationId,
//       senderId: userProfile.$id,
//       senderType: userProfile.userType,
//       senderName: userProfile.name,
//       message: newMessage.trim(),
//     };

//     // optimistic message object
//     const optimistic = {
//       $id: messageId,
//       ...messageData,
//       $createdAt: nowISO,
//       _optimistic: true,
//     };

//     // update state + module cache immediately
//     const merged = dedupeAndSortMessages([...(CHAT_CACHE[consultationId] || []), optimistic]);
//     CHAT_CACHE[consultationId] = merged;
//     setMessages(merged);
//     setNewMessage("");

//     try {
//       let created = false;

//       // strategy 1: default perms
//       try {
//         await databases.createDocument(DATABASE_ID, COLLECTIONS.MESSAGES, messageId, messageData);
//         created = true;
//         console.log("✅ send: created with default perms");
//       } catch (e1) {
//         console.warn("⚠️ send: default perms failed:", e1?.message || e1);

//         // strategy 2: open perms
//         try {
//           await databases.createDocument(DATABASE_ID, COLLECTIONS.MESSAGES, messageId, messageData, [
//             "read(any)",
//             "update(any)",
//             "delete(any)",
//           ]);
//           created = true;
//           console.log("✅ send: created with open perms");
//         } catch (e2) {
//           console.warn("⚠️ send: open perms failed:", e2?.message || e2);

//           // strategy 3: role-based
//           try {
//             await databases.createDocument(DATABASE_ID, COLLECTIONS.MESSAGES, messageId, messageData, [
//               "read(users)",
//               "update(users)",
//               "delete(users)",
//             ]);
//             created = true;
//             console.log("✅ send: created with role perms");
//           } catch (e3) {
//             console.error("❌ send: all create strategies failed:", e3?.message || e3);
//             throw e3;
//           }
//         }
//       }

//       if (created) {
//         // small delay and reload to reconcile (removes _optimistic flag and uses server $createdAt)
//         await wait(600);
//         await quickReloadAfterSend();
//       }
//     } catch (err) {
//       console.error("❌ sendMessage final error:", err?.message || err);
//       Alert.alert("Error", "Failed to send message. It remains visible locally and will be retried on next reload.");
//     } finally {
//       setSending(false);
//     }
//   };

//   // Quick reload just for this consultation that prefers targeted query then fallback
//   const quickReloadAfterSend = async () => {
//     if (!consultationId) return;
//     try {
//       let docs = [];
//       try {
//         const resp = await databases.listDocuments(DATABASE_ID, COLLECTIONS.MESSAGES, [
//           Query.equal("consultationId", consultationId),
//           Query.orderAsc("$createdAt"),
//         ]);
//         if (Array.isArray(resp.documents) && resp.documents.length > 0) docs = resp.documents;
//       } catch (err) {
//         // ignore targeted failure here
//       }

//       if (!docs || docs.length === 0) {
//         try {
//           const all = await databases.listDocuments(DATABASE_ID, COLLECTIONS.MESSAGES);
//           const filtered = (all.documents || []).filter((m) => String(m.consultationId) === String(consultationId));
//           docs = filtered;
//         } catch (e) {}
//       }

//       if (docs && docs.length > 0) {
//         const final = dedupeAndSortMessages(docs);
//         CHAT_CACHE[consultationId] = final;
//         setMessages(final);
//       } else {
//         // keep existing optimistic state
//       }
//     } catch (err) {
//       console.warn("quickReloadAfterSend err", err);
//     }
//   };

//   // Render single message
//   const renderMessage = ({ item }) => {
//     const isOwn = item.senderId === userProfile?.$id;
//     return (
//       <View style={[styles.messageContainer, isOwn ? styles.ownMessage : styles.otherMessage]}>
//         {!isOwn && (
//           <Text style={styles.senderName}>
//             {item.senderType === "doctor" ? "Dr. " : ""}
//             {item.senderName}
//           </Text>
//         )}
//         <View style={[styles.messageBubble, isOwn ? styles.ownBubble : styles.otherBubble]}>
//           <Text style={[styles.messageText, isOwn ? styles.ownMessageText : styles.otherMessageText]}>
//             {item.message}
//           </Text>
//         </View>
//         <Text style={styles.timestamp}>
//           {item.$createdAt
//             ? new Date(item.$createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
//             : ""}
//         </Text>
//       </View>
//     );
//   };

//   if (!consultationId) {
//     return (
//       <View style={styles.centered}>
//         <Text style={styles.errorText}>No consultation found</Text>
//         <Text style={styles.errorSubtext}>Please start a new consultation.</Text>
//         <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
//           <Text style={styles.backButtonText}>Go Back</Text>
//         </TouchableOpacity>
//       </View>
//     );
//   }

//   const getChatTitle = () => (userProfile?.userType === "patient" ? `Dr. ${doctorName}` : patientName);

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === "ios" ? "padding" : "height"}
//       keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
//     >
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => router.back()} style={styles.backButtonIcon}>
//           <Ionicons name="arrow-back" size={24} color="#000" />
//         </TouchableOpacity>
//         <View style={styles.headerInfo}>
//           <Text style={styles.headerTitle}>{getChatTitle()}</Text>
//           <Text style={styles.headerSubtitle}>
//             {userProfile?.userType === "patient" ? "Medical Consultation" : "Patient Consultation"}
//           </Text>
//         </View>
//         <View style={styles.headerSpacer} />
//       </View>

//       <View style={styles.debugBar}>
//         <Text style={styles.debugText}>
//           💬 {messages.length} messages • 👤 {userProfile?.userType || "unknown"} • 🔄 Polling
//         </Text>
//       </View>

//       <View style={styles.messagesContainer}>
//         {loading ? (
//           <View style={styles.centered}>
//             <ActivityIndicator size="large" color="#2ecc71" />
//             <Text style={styles.loadingText}>Loading messages...</Text>
//           </View>
//         ) : (
//           <FlatList
//             ref={flatListRef}
//             data={messages}
//             keyExtractor={(item) => item.$id || `${item.senderId}_${item.$createdAt}_${Math.random()}`}
//             renderItem={renderMessage}
//             style={styles.messagesList}
//             contentContainerStyle={[styles.messagesContent, messages.length === 0 && styles.emptyMessagesContent]}
//             showsVerticalScrollIndicator={true}
//             onContentSizeChange={() => {
//               if (messages.length > 0) flatListRef.current?.scrollToEnd({ animated: true });
//             }}
//             ListEmptyComponent={
//               <View style={styles.emptyState}>
//                 <Ionicons name="chatbubble-outline" size={80} color="#d0f0e0" />
//                 <Text style={styles.emptyText}>Start your conversation</Text>
//                 <Text style={styles.emptySubtext}>
//                   {userProfile?.userType === "patient"
//                     ? `Describe your symptoms to Dr. ${doctorName}`
//                     : "Welcome! Patient will describe their symptoms soon."}
//                 </Text>
//               </View>
//             }
//           />
//         )}
//       </View>

//       <View style={styles.inputContainer}>
//         <TextInput
//           style={styles.textInput}
//           value={newMessage}
//           onChangeText={setNewMessage}
//           placeholder={
//             userProfile?.userType === "patient" ? "Describe how you feel..." : "Type your medical response..."
//           }
//           multiline
//           editable={!sending}
//           placeholderTextColor="#999"
//         />
//         <TouchableOpacity
//           onPress={sendMessage}
//           disabled={!newMessage.trim() || sending}
//           style={[styles.sendButton, (!newMessage.trim() || sending) && styles.sendButtonDisabled]}
//         >
//           {sending ? <ActivityIndicator size="small" color="#fff" /> : <Ionicons name="send" size={20} color="#fff" />}
//         </TouchableOpacity>
//       </View>
//     </KeyboardAvoidingView>
//   );
// };

// export default Chat;

// // ---------- Styles (kept similar to your new UI) ----------
// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#f8f9fa" },
//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//     backgroundColor: "#fff",
//     borderBottomWidth: 1,
//     borderBottomColor: "#e9ecef",
//     paddingTop: Platform.OS === "android" ? 45 : 55,
//   },
//   backButtonIcon: { marginRight: 12, padding: 4 },
//   headerInfo: { flex: 1 },
//   headerTitle: { fontSize: 18, fontWeight: "600", color: "#2c3e50" },
//   headerSubtitle: { fontSize: 12, color: "#7f8c8d", marginTop: 2 },
//   headerSpacer: { width: 36 },
//   debugBar: {
//     backgroundColor: "#e3f2fd",
//     paddingVertical: 4,
//     paddingHorizontal: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: "#bbdefb",
//   },
//   debugText: { fontSize: 10, color: "#1976d2", textAlign: "center", fontWeight: "500" },
//   messagesContainer: { flex: 1, backgroundColor: "#f8f9fa" },
//   messagesList: { flex: 1 },
//   messagesContent: { paddingHorizontal: 16, paddingVertical: 12 },
//   emptyMessagesContent: { flexGrow: 1, justifyContent: "center" },
//   emptyState: { alignItems: "center", padding: 24 },
//   emptyText: { fontSize: 16, color: "#95a5a6", marginTop: 16, fontWeight: "500" },
//   emptySubtext: { fontSize: 14, color: "#bdc3c7", marginTop: 8, textAlign: "center", lineHeight: 20 },
//   loadingText: { marginTop: 12, color: "#7f8c8d", fontSize: 14 },
//   messageContainer: { marginBottom: 16, maxWidth: "85%" },
//   ownMessage: { alignSelf: "flex-end", alignItems: "flex-end" },
//   otherMessage: { alignSelf: "flex-start", alignItems: "flex-start" },
//   senderName: { fontSize: 12, color: "#7f8c8d", marginBottom: 4, marginLeft: 12, fontWeight: "500" },
//   messageBubble: {
//     paddingVertical: 10,
//     paddingHorizontal: 14,
//     borderRadius: 18,
//     marginBottom: 4,
//     minHeight: 40,
//     justifyContent: "center",
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   ownBubble: { backgroundColor: "#2ecc71", borderBottomRightRadius: 6 },
//   otherBubble: { backgroundColor: "#ffffff", borderBottomLeftRadius: 6, borderWidth: 1, borderColor: "#e9ecef" },
//   messageText: { fontSize: 15, lineHeight: 20 },
//   ownMessageText: { color: "#ffffff" },
//   otherMessageText: { color: "#2c3e50" },
//   timestamp: { fontSize: 11, color: "#95a5a6", marginTop: 2 },
//   inputContainer: {
//     flexDirection: "row",
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     alignItems: "flex-end",
//     backgroundColor: "#fff",
//     borderTopWidth: 1,
//     borderTopColor: "#e9ecef",
//     paddingBottom: Platform.OS === "ios" ? 25 : 12,
//   },
//   textInput: {
//     flex: 1,
//     borderWidth: 1,
//     borderColor: "#dfe6e9",
//     borderRadius: 24,
//     paddingHorizontal: 16,
//     paddingVertical: 10,
//     marginRight: 12,
//     minHeight: 44,
//     maxHeight: 100,
//     backgroundColor: "#f8f9fa",
//     fontSize: 15,
//     color: "#2c3e50",
//   },
//   sendButton: {
//     width: 44,
//     height: 44,
//     borderRadius: 22,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#2ecc71",
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 3,
//   },
//   sendButtonDisabled: { backgroundColor: "#bdc3c7" },
//   centered: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
//   errorText: { fontSize: 18, fontWeight: "bold", color: "#2c3e50", marginBottom: 8, textAlign: "center" },
//   errorSubtext: { fontSize: 14, color: "#7f8c8d", marginBottom: 20, textAlign: "center", lineHeight: 20 },
//   backButton: {
//     backgroundColor: "#2ecc71",
//     paddingHorizontal: 24,
//     paddingVertical: 12,
//     borderRadius: 8,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 3,
//   },
//   backButtonText: { color: "#fff", fontWeight: "600", fontSize: 14 },
// });



import { StyleSheet, FlatList, TextInput, KeyboardAvoidingView, Platform, Alert, ActivityIndicator, View, Text, TouchableOpacity, Image } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState, useRef } from "react";
import { useUser } from "../../hooks/useUser";
import { databases, ID, DATABASE_ID, COLLECTIONS, Query } from "../../lib/appwrite";
import { Ionicons } from "@expo/vector-icons";

const Chat = () => {
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [sending, setSending] = useState(false);
    const [loading, setLoading] = useState(true);
    const [consultationInfo, setConsultationInfo] = useState(null);
    const params = useLocalSearchParams();
    const router = useRouter();
    const { userProfile } = useUser();
    const flatListRef = useRef(null);

    const consultationId = params.consultationId;
    const doctorName = params.doctorName || "Doctor";
    const patientName = params.patientName || "Patient";

    console.log("🔄 Chat screen loaded - Consultation ID:", consultationId);
    console.log("👤 Current user type:", userProfile?.userType);
    console.log("👤 Current user ID:", userProfile?.$id);

    // useEffect(() => {
    //     if (!consultationId) {
    //         console.error("❌ No consultationId provided in params");
    //         Alert.alert("Error", "No consultation ID provided.");
    //         setLoading(false);
    //         return;
    //     }

    //     console.log("✅ consultationId found:", consultationId);
    //     loadConsultationInfo();
    //     loadMessages();

    //     // Set up real-time updates
    //     const interval = setInterval(loadMessages, 2000);
    //     return () => clearInterval(interval);
    // }, [consultationId]);

    useEffect(() => {
        if (!consultationId) {
            console.error("❌ No consultationId provided in params");
            Alert.alert("Error", "No consultation ID provided.");
            setLoading(false);
            return;
        }

        console.log("✅ consultationId found:", consultationId);

        // Load consultation info first, THEN load messages
        const loadData = async () => {
            await loadConsultationInfo();
            await loadMessages();
        };

        loadData();

        // Set up real-time updates
        const interval = setInterval(loadMessages, 3000);
        return () => clearInterval(interval);
    }, [consultationId]);

    // Auto-scroll to bottom when messages change
    useEffect(() => {
        if (messages.length > 0 && flatListRef.current) {
            setTimeout(() => {
                flatListRef.current?.scrollToEnd({ animated: true });
            }, 100);
        }
    }, [messages]);

    // const loadConsultationInfo = async () => {
    //     try {
    //         console.log("🔄 Loading consultation info...");
    //         const consultation = await databases.getDocument(DATABASE_ID, COLLECTIONS.CONSULTATIONS, consultationId);
    //         console.log("✅ Consultation info:", {
    //             id: consultation.$userId,
    //             patientId: consultation.patientId,
    //             doctorId: consultation.doctorId,
    //             patientName: consultation.patientName,
    //             doctorName: consultation.doctorName,
    //         });
    //         setConsultationInfo(consultation);
    //     } catch (error) {
    //         console.error("❌ Failed to load consultation info:", error);
    //     }
    // };
    const loadConsultationInfo = async () => {
        try {
            console.log("🔄 Loading consultation info...");
            const consultation = await databases.getDocument(DATABASE_ID, COLLECTIONS.CONSULTATIONS, consultationId);
            console.log("✅ Consultation info loaded:", {
                id: consultation.$id,
                patientId: consultation.patientId,
                doctorId: consultation.doctorId,
                patientName: consultation.patientName,
                doctorName: consultation.doctorName,
            });
            setConsultationInfo(consultation);
            return consultation; // Return the data
        } catch (error) {
            console.error("❌ Failed to load consultation info:", error);
            return null;
        }
    };

    // NEW APPROACH: Universal message loading
    // const loadMessages = async () => {
    //     if (!consultationId) {
    //         console.log("asdfghjkl");
    //         setLoading(false);
    //         return;
    //     }

    //     try {
    //         console.log("🔄 Loading messages for consultation:", consultationId);

    //         // Method 1: Try direct query first
    //         try {
    //             const response = await databases.listDocuments(DATABASE_ID, COLLECTIONS.MESSAGES, [Query.equal("consultationId", consultationId), Query.orderAsc("$createdAt")]);

    //             console.log("✅ Direct query - Messages found:", response.documents.length);

    //             console.log("length: ", response.documents.length);
    //             if (response.documents.length >= 0) {
    //                 setMessages(response.documents);
    //                 // console.log("ALL MESSAGES 1234567890");
    //                 setLoading(false);

    //                 // Method 2: Load all messages and filter client-side (bypasses permission issues)
    //                 console.log("🔄 Trying client-side filtering method...");
    //                 const allMessages = await databases.listDocuments(DATABASE_ID, COLLECTIONS.MESSAGES);
    //                 console.log("📨 Total messages in database:", allMessages.documents.length);

    //                 console.log("the actual messages: ", allMessages);
    //                 // console.log("ID: ", consultationId);
    //                 // console.log("ID type: ", typeof consultationId);

    //                 const consultationMessages = allMessages.documents.filter((msg) => {
    //                     console.log(msg.consultationId);
    //                     console.log(consultationId);
    //                     return msg.consultationId === consultationId;
    //                 });

    //                 console.log("✅ Client-side filtered messages:", consultationMessages.length);

    //                 const sortedMessages = consultationMessages.sort((a, b) => new Date(a.$createdAt) - new Date(b.$createdAt));
    //                 console.log("sorted messages: ", sortedMessages);

    //                 setMessages(sortedMessages);

    //                 return;
    //             }
    //         } catch (queryError) {
    //             console.log("❌ Direct query failed, trying alternative...");
    //         }

    //         // // Method 2: Load all messages and filter client-side (bypasses permission issues)
    //         // console.log("🔄 Trying client-side filtering method...");
    //         // const allMessages = await databases.listDocuments(DATABASE_ID, COLLECTIONS.MESSAGES);
    //         // console.log("📨 Total messages in database:", allMessages.documents.length);

    //         // console.log("the actual messages: ", allMessages);

    //         // const consultationMessages = allMessages.documents.filter((msg) => msg.consultationId === consultationId);

    //         // console.log("✅ Client-side filtered messages:", consultationMessages.length);

    //         // const sortedMessages = consultationMessages.sort((a, b) => new Date(a.$createdAt) - new Date(b.$createdAt));

    //         // setMessages(sortedMessages);
    //     } catch (error) {
    //         console.error("❌ All message loading methods failed:", error);

    //         // Final fallback: Create a test message to verify the flow
    //         if (messages.length === 0) {
    //             console.log("🔄 Creating test message for debugging...");
    //             const testMessage = {
    //                 $id: "test-message",
    //                 consultationId: consultationId,
    //                 senderId: userProfile?.$id,
    //                 senderType: userProfile?.userType,
    //                 senderName: userProfile?.name,
    //                 message: "This is a test message",
    //                 $createdAt: new Date().toISOString(),
    //             };
    //             setMessages([testMessage]);
    //         }
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    const loadMessages = async () => {
        if (!consultationId) {
            setLoading(false);
            return;
        }

        try {
            console.log("🔄 SIMPLE: Loading messages for:", consultationId);

            // Simple approach: Just load by consultationId
            const response = await databases.listDocuments(DATABASE_ID, COLLECTIONS.MESSAGES, [Query.equal("consultationId", consultationId), Query.orderAsc("$createdAt")]);

            console.log("✅ Simple query result:", response.documents.length, "messages");
            setMessages(response.documents);
        } catch (error) {
            console.error("❌ Simple load failed:", error);

            // Ultra simple fallback: Load all and filter client-side
            const allMessages = await databases.listDocuments(DATABASE_ID, COLLECTIONS.MESSAGES);
            const filtered = allMessages.documents.filter((msg) => msg.consultationId === consultationId);
            console.log("🔄 Client-side filtered:", filtered.length, "messages");
            setMessages(filtered);
        } finally {
            setLoading(false);
        }
    };

    // NEW APPROACH: Smart message sending with permission handling
    const sendMessage = async () => {
        if (!newMessage.trim() || sending || !consultationId) {
            return;
        }

        setSending(true);
        try {
            const messageId = ID.unique();
            console.log("🔄 Sending message with ID:", messageId);

            const messageData = {
                consultationId: consultationId,
                senderId: userProfile.$id,
                senderType: userProfile.userType,
                senderName: userProfile.name,
                message: newMessage.trim(),
                // addded
                patientId: consultationInfo.patientId,
                doctorId: consultationInfo.doctorId,
            };

            console.log("📦 Message data:", messageData);

            // Try multiple permission strategies
            let sentSuccessfully = false;

            // Strategy 1: Try without explicit permissions (use collection defaults)
            try {
                await databases.createDocument(DATABASE_ID, COLLECTIONS.MESSAGES, messageId, messageData);
                console.log("✅ Message sent with default permissions");
                sentSuccessfully = true;
            } catch (permError) {
                console.log("❌ Default permissions failed, trying with open permissions...");

                // Strategy 2: Try with open permissions
                try {
                    await databases.createDocument(DATABASE_ID, COLLECTIONS.MESSAGES, messageId, messageData, ["read(any)", "update(any)", "delete(any)"]);
                    console.log("✅ Message sent with open permissions");
                    sentSuccessfully = true;
                } catch (openPermError) {
                    console.log("❌ Open permissions failed, trying role-based permissions...");

                    // Strategy 3: Try with role-based permissions
                    try {
                        await databases.createDocument(DATABASE_ID, COLLECTIONS.MESSAGES, messageId, messageData, ["read(users)", "update(users)", "delete(users)"]);
                        console.log("✅ Message sent with role-based permissions");
                        sentSuccessfully = true;
                    } catch (roleError) {
                        console.log("❌ All permission strategies failed");
                        throw roleError;
                    }
                }
            }

            if (sentSuccessfully) {
                setNewMessage("");
                // Add the message locally immediately for better UX
                const newMessageObj = {
                    $id: messageId,
                    ...messageData,
                    $createdAt: new Date().toISOString(),
                };
                setMessages((prev) => [...prev, newMessageObj]);

                // Then reload to get the actual message from server
                setTimeout(() => {
                    loadMessages();
                }, 500);
            }
        } catch (error) {
            console.error("❌ Failed to send message:", error);
            Alert.alert("Error", "Failed to send message. Please try again.");
        } finally {
            setSending(false);
        }
    };

    const renderMessage = ({ item }) => {
        const isOwnMessage = item.senderId === userProfile?.$id;

        return (
            <View style={[styles.messageContainer, isOwnMessage ? styles.ownMessage : styles.otherMessage]}>
                {!isOwnMessage && (
                    <Text style={styles.senderName}>
                        {item.senderType === "doctor" ? "Dr. " : ""}
                        {item.senderName}
                    </Text>
                )}

                <View style={[styles.messageBubble, isOwnMessage ? styles.ownBubble : styles.otherBubble]}>
                    <Text style={[styles.messageText, isOwnMessage ? styles.ownMessageText : styles.otherMessageText]}>{item.message}</Text>
                </View>

                <Text style={styles.timestamp}>
                    {new Date(item.$createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </Text>
            </View>
        );
    };

    if (!consultationId) {
        return (
            <View style={styles.centered}>
                <Text style={styles.errorText}>No consultation found</Text>
                <Text style={styles.errorSubtext}>Please start a new consultation.</Text>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const getChatTitle = () => {
        return userProfile?.userType === "patient" ? `Dr. ${doctorName}` : patientName;
    };

    const getOtherPersonName = () => {
        return userProfile?.userType === "patient" ? doctorName : patientName;
    };

    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : "height"} keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButtonIcon}>
                    <Ionicons name="arrow-back" size={24} color="#000" />
                </TouchableOpacity>

                <View style={styles.headerInfo}>
                    <Text style={styles.headerTitle}>{getChatTitle()}</Text>
                    <Text style={styles.headerSubtitle}>{userProfile?.userType === "patient" ? "Medical Consultation" : "Patient Consultation"}</Text>
                </View>

                <View style={styles.headerSpacer} />
            </View>

            {/* Debug Info */}
            <View style={styles.debugBar}>
                <Text style={styles.debugText}>
                    💬 {messages.length} messages • 👤 {userProfile?.userType} • 🔄 Auto-refresh
                </Text>
            </View>

            {/* Messages Area */}
            <View style={styles.messagesContainer}>
                {loading ? (
                    <View style={styles.centered}>
                        <ActivityIndicator size="large" color="#2ecc71" />
                        <Text style={styles.loadingText}>Loading messages...</Text>
                    </View>
                ) : (
                    <FlatList
                        ref={flatListRef}
                        data={messages}
                        keyExtractor={(item) => item.$id}
                        renderItem={renderMessage}
                        style={styles.messagesList}
                        contentContainerStyle={[styles.messagesContent, messages.length === 0 && styles.emptyMessagesContent]}
                        inverted={false}
                        showsVerticalScrollIndicator={true}
                        onContentSizeChange={() => {
                            if (messages.length > 0) {
                                flatListRef.current?.scrollToEnd({ animated: true });
                            }
                        }}
                        ListEmptyComponent={
                            <View style={styles.emptyState}>
                                <Ionicons name="chatbubble-outline" size={80} color="#d0f0e0" />
                                <Text style={styles.emptyText}>Start your conversation</Text>
                                <Text style={styles.emptySubtext}>
                                    {userProfile?.userType === "patient" ? "Describe your symptoms to Dr. " + doctorName : "Welcome! Patient will describe their symptoms soon."}
                                </Text>
                            </View>
                        }
                    />
                )}
            </View>

            {/* Input Area */}
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.textInput}
                    value={newMessage}
                    onChangeText={setNewMessage}
                    placeholder={userProfile?.userType === "patient" ? "Describe how you feel..." : "Type your medical response..."}
                    multiline={true}
                    editable={!sending}
                    placeholderTextColor="#999"
                />
                <TouchableOpacity onPress={sendMessage} disabled={!newMessage.trim() || sending} style={[styles.sendButton, (!newMessage.trim() || sending) && styles.sendButtonDisabled]}>
                    {sending ? <ActivityIndicator size="small" color="#fff" /> : <Ionicons name="send" size={20} color="#fff" />}
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
};

export default Chat;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f8f9fa",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: "#fff",
        borderBottomWidth: 1,
        borderBottomColor: "#e9ecef",
        paddingTop: Platform.OS === "android" ? 45 : 55,
    },
    backButtonIcon: {
        marginRight: 12,
        padding: 4,
    },
    headerInfo: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#2c3e50",
    },
    headerSubtitle: {
        fontSize: 12,
        color: "#7f8c8d",
        marginTop: 2,
    },
    headerSpacer: {
        width: 36, // Balance the back button space
    },
    debugBar: {
        backgroundColor: "#e3f2fd",
        paddingVertical: 4,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#bbdefb",
    },
    debugText: {
        fontSize: 10,
        color: "#1976d2",
        textAlign: "center",
        fontWeight: "500",
    },
    messagesContainer: {
        flex: 1,
        backgroundColor: "#f8f9fa",
    },
    messagesList: {
        flex: 1,
    },
    messagesContent: {
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    emptyMessagesContent: {
        flexGrow: 1,
        justifyContent: "center",
    },
    emptyState: {
        alignItems: "center",
        padding: 24,
    },
    emptyText: {
        fontSize: 16,
        color: "#95a5a6",
        marginTop: 16,
        fontWeight: "500",
    },
    emptySubtext: {
        fontSize: 14,
        color: "#bdc3c7",
        marginTop: 8,
        textAlign: "center",
        lineHeight: 20,
    },
    loadingText: {
        marginTop: 12,
        color: "#7f8c8d",
        fontSize: 14,
    },
    messageContainer: {
        marginBottom: 16,
        maxWidth: "85%",
    },
    ownMessage: {
        alignSelf: "flex-end",
        alignItems: "flex-end",
    },
    otherMessage: {
        alignSelf: "flex-start",
        alignItems: "flex-start",
    },
    senderName: {
        fontSize: 12,
        color: "#7f8c8d",
        marginBottom: 4,
        marginLeft: 12,
        fontWeight: "500",
    },
    messageBubble: {
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 18,
        marginBottom: 4,
        minHeight: 40,
        justifyContent: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    ownBubble: {
        backgroundColor: "#2ecc71",
        borderBottomRightRadius: 6,
    },
    otherBubble: {
        backgroundColor: "#ffffff",
        borderBottomLeftRadius: 6,
        borderWidth: 1,
        borderColor: "#e9ecef",
    },
    messageText: {
        fontSize: 15,
        lineHeight: 20,
    },
    ownMessageText: {
        color: "#ffffff",
    },
    otherMessageText: {
        color: "#2c3e50",
    },
    timestamp: {
        fontSize: 11,
        color: "#95a5a6",
        marginTop: 2,
    },
    inputContainer: {
        flexDirection: "row",
        paddingHorizontal: 16,
        paddingVertical: 12,
        alignItems: "flex-end",
        backgroundColor: "#fff",
        borderTopWidth: 1,
        borderTopColor: "#e9ecef",
        paddingBottom: Platform.OS === "ios" ? 25 : 12,
    },
    textInput: {
        flex: 1,
        borderWidth: 1,
        borderColor: "#dfe6e9",
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 10,
        marginRight: 12,
        minHeight: 44,
        maxHeight: 100,
        backgroundColor: "#f8f9fa",
        fontSize: 15,
        color: "#2c3e50",
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#2ecc71",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    sendButtonDisabled: {
        backgroundColor: "#bdc3c7",
    },
    centered: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
    },
    errorText: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#2c3e50",
        marginBottom: 8,
        textAlign: "center",
    },
    errorSubtext: {
        fontSize: 14,
        color: "#7f8c8d",
        marginBottom: 20,
        textAlign: "center",
        lineHeight: 20,
    },
    backButton: {
        backgroundColor: "#2ecc71",
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    backButtonText: {
        color: "#fff",
        fontWeight: "600",
        fontSize: 14,
    },
});

// ===============================================================================
