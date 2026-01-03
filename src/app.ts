import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { Application, Request, Response } from 'express';
import notFound from './app/middlewares/notFound';
import router from './app/routes';

const app: Application = express();

/* parsers */
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use('/api', router);

app.get('/', (req: Request, res: Response) => {
  res.send('API is running...');
});

app.use(notFound);

export default app;
