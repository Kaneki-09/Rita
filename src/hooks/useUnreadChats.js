import { collection, query, where } from "firebase/firestore";
import { useCollectionData } from "react-firebase-hooks/firestore";
import { auth, db } from "../config/firebase-config";

const ms = (t) => t?.toMillis?.() ?? 0;

// Number of chats whose last message is from the other person and not read yet.
export default function useUnreadChats() {
  const uid = auth.currentUser?.uid;
  // Passing undefined skips the query (e.g. before login)
  const [chats] = useCollectionData(
    uid
      ? query(
          collection(db, "chats"),
          where("participants", "array-contains", uid),
        )
      : undefined,
  );
  return (chats ?? []).filter(
    (c) =>
      c.lastSenderId &&
      c.lastSenderId !== uid &&
      ms(c.updatedAt) > ms(c.lastRead?.[uid]),
  ).length;
}
