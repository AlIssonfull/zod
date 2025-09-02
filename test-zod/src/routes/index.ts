import express from 'express';
import { postsSchema } from '../schemas/postsSchema.ts';

import z from 'zod';

const router = express.Router();

router.post('/user', (req, res) => {
    const UserSchema = z.object({
    name: z.string().min(2).trim(),
    email: z.email(),
    age: z.number().int().min(18),
});

const result = UserSchema.safeParse(req.body);

if (!result.success) {
    return res.status(400).json({ error: 'Dados inválidos', issues: result.error.issues });
}

    const { name, email, age } = result.data;

    console.log('Processando...');
    console.log(name,email,age);

    res.status(201).json({ result: 'Tudo certo' });
});

router.get('/post', async (req, res)=>{
    const request= await fetch('https://jsonplaceholder.typicode.com/posts');
    const data= await request.json();

   const result=postsSchema.safeParse(data);

if(!result.success){
    return res.status(400 | 500).json({error:'Invalido'})
}
    console.log(result);

    const totalpost=result.data.length;
    res.json({posts:totalpost});
});

export default router;