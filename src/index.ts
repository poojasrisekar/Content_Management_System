import express, { Request, Response } from 'express';
import cors from 'cors';
import { apiV1Routes } from "./routes/index"


const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ? API Routes
app.use( apiV1Routes);

app.get('/', (req: Request, res: Response) => {
  res.send('API is running...');
});

// ? listening port

app.listen(PORT, () => {
    console.info("========================================");
    console.info("🚀 Server is up and running!");
    console.info("========================================");
    console.info(`🌍 Environment : ${process.env.NODE_ENV || 'development'}`);
    console.info(`🔗 Listening on port : ${PORT}`);
    console.info(`🏠 Host : http://localhost:${PORT}`);
    console.info("========================================");
});

