import express, {Express, NextFunction, Request, Response} from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app: Express = express();
app.disable('x-powered-by');
app.set('view engine', 'ejs');
app.use('/public', express.static('public'));
app.use(express.json())
app.use(express.urlencoded({ extended: true }));

const port: number = Number(process.env.PORT) || 1337;

const contact_details = {username: `${process.env.GENERAL_USERNAME}`, discord: {'id': `${process.env.OWNER_ID}`}};

app.get('/', (req: Request, res: Response) => {
    res.render('pages/index', contact_details);
});

app.get('/projects', (req: Request, res: Response) => {
    tba(res);
});

app.get('/about-me', (req: Request, res: Response) => {
   tba(res);
});

function tba(res: Response){
    res.render('pages/tba', contact_details);
    return;
}

app.use(function(req: Request, res: Response, next: NextFunction) {
    res.redirect('/');
});

app.listen(port, () => {
    console.log(`[SERVER]: Running at http://127.0.0.1:${port}`);
});
