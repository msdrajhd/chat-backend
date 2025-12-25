import { Router } from "express";
import { createChat,sendMessage,getMessages,markMessageRead,updateLastSeen } from "./chat.controller";

const router = Router();
router.post('/create',createChat);
router.post('/:chatId/message/send',sendMessage);
router.post('/:chatId/messages',getMessages);
router.post('/:chatId/message/:messageId/read',markMessageRead);
router.post('/:chatId/lastseen',updateLastSeen);

export default router;