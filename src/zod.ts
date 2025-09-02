import z from 'zod';

const schema= z.object({
    name: z.string().trim().optional(),
    email: z.email({error:'campo obrigatorio e apenas string'}).trim().optional(),
    age:z.number().gte(18, 'precisa ser maior de idade').int('apenas numeros inteiros').default(18),
    estado:z.string().trim().endsWith('-BR').optional(),
    status:z.boolean({error:'campo obrigatorio'}),
    caracteristics:z.array(
        z.object({
            name:z.string().trim(),
            value:z.number()
        })
    ).optional()
});

type User=z.infer<typeof schema>;

let data: User= {
    name:"alisson",
    email:'oi@oi.ocm.br',
    age:18,
    estado:"SP-BR",
    status:true,
    caracteristics:[
        {name:"fire",value:10}
    ]
};

const result= schema.safeParse(data);
if (!result.success) {
    console.log(result.error.issues)
}else{
    console.log(result.data)
}