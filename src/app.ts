import express from 'express';
import cors from 'cors';
import chatRoutes from './modules/chat/chat.routes';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/chat',chatRoutes);

app.get('/', (req,res) => {
    res.send('Chat backend running');
})

export default app;