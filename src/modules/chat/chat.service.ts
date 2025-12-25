import { db } from '../../config/db'
import { firestore } from '../../config/firebase'
import admin from 'firebase-admin'
export const createOrGetChat = async (
  userAId: number,
  userBId: number
): Promise<number> => {
  const [rows]: any = await db.query(
    `
    SELECT chat_id FROM chat_members
    WHERE user_id IN (?, ?)
    GROUP BY chat_id
    HAVING COUNT(DISTINCT user_id) = 2
    `,
    [userAId, userBId]
  )

  if (rows.length) return rows[0].chat_id

  const [chat]: any = await db.query('INSERT INTO chats () VALUES ()')
  const chatId = chat.insertId

  await db.query(
    `
    INSERT INTO chat_members (chat_id, user_id)
    VALUES (?, ?), (?, ?)
    `,
    [chatId, userAId, chatId, userBId]
  )

  return chatId
}
export const sendMessage = async (
  chatId: string,
  senderId: number,
  text: string
) => {
  await firestore
    .collection('chats')
    .doc(chatId)
    .collection('messages')
    .add({
      senderId,
      text,
      createdAt: new Date(),
      readBy: [senderId],
    })
}

export const getMessages = async (chatId: string) => {
  const snap = await firestore
    .collection('chats')
    .doc(chatId)
    .collection('messages')
    .orderBy('createdAt', 'asc')
    .limit(50)
    .get()

  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

export const markRead = async (
  chatId: string,
  messageId: string,
  userId: number
) => {
  await firestore
    .collection('chats')
    .doc(chatId)
    .collection('messages')
    .doc(messageId)
    .update({
      readBy: admin.firestore.FieldValue.arrayUnion(userId),
    })
}

export const updateLastSeen = async (
  chatId: string,
  userId: number,
  messageId: string
) => {
  await firestore
    .collection('chats')
    .doc(chatId)
    .set(
      {
        lastSeen: {
          [userId]: messageId,
        },
      },
      { merge: true }
    )
}