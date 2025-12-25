import { Request, Response } from 'express'
import * as ChatService from './chat.service'

export const createChat = async (req: Request, res: Response) => {
  const { userAId, userBId } = req.body
  const chatId = await ChatService.createOrGetChat(userAId, userBId)
  res.json({ chatId })
}

export const sendMessage = async (req: Request, res: Response) => {
  const { chatId } = req.params
  const { senderId, text } = req.body

  await ChatService.sendMessage(chatId, senderId, text)
  res.json({ success: true })
}

export const getMessages = async (req: Request, res: Response) => {
  const { chatId } = req.params
  const messages = await ChatService.getMessages(chatId)
  res.json(messages)
}

export const markMessageRead = async (req: Request, res: Response) => {
  const { chatId, messageId } = req.params
  const { userId } = req.body

  await ChatService.markRead(chatId, messageId, userId)
  res.json({ success: true })
}

export const updateLastSeen = async (req: Request, res: Response) => {
  const { chatId } = req.params
  const { userId, messageId } = req.body

  await ChatService.updateLastSeen(chatId, userId, messageId)
  res.json({ success: true })
}