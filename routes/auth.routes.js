import { Router} from 'express';
import { signUp, signIn, signOut } from '../controller/auth.controller.js';
import authorize from '../middleware/auth.middleware.js';


const authRouter = Router();


authRouter.post('/sign-up', signUp);

authRouter.post('/sign-in',authorize, signIn);

authRouter.post('/sign-out', signOut);



export default authRouter