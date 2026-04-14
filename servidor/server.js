import express from 'express';
import cors from 'cors';
import userRoutes from "./rotas/users.js"

const app = express();

app.use(express.json());
app.use(cors());

app.use('/usuarios', userRoutes);

app.listen(3000);