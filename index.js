import express from 'express'
import { config } from 'dotenv'
import connectDB from './DB/connection.js'
import * as indexRouter from './src/indexRouter.js'
import { globaleResponse } from './src/middlewares/error-handling.middleware.js'
import helmet from 'helmet';
import { generalLimiter } from './utils/limiter.js'
import cors from 'cors';
import { schema } from './src/graphql/schema.js'
import { root } from './src/graphql/resolvers.js'
import { graphqlHTTP } from 'express-graphql'
import auth from './src/middlewares/authentication.js'


config()
const app = express()
const port = 3000

app.set('trust proxy', 1);
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
        },
    },
}));

const whitelist = ['http://localhost:3000', 'https://www.smartnoteapp.com'];

const corsOptions = {
    origin: function (origin, callback) {
        if (whitelist.indexOf(origin) !== -1 || !origin) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS Security System!'));
        }
    },
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions));

app.use(generalLimiter);

app.use(express.json())


app.use(`/api/uploads`, express.static('./uploads'))
app.use('/api/auth', indexRouter.authRouter)
app.use('/api/note', indexRouter.noteRouter)
app.use(
    "/graphql",
    auth(), 
    graphqlHTTP({
        schema,
        rootValue: root,
        graphiql: true
    })
);


app.use((req, res, next) => {
    const error = new Error("This router is not exist");
    error.status = 404;
    return next(error);
});


app.use(globaleResponse)

connectDB()

app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))