import { PrismaClient } from "@prisma/client";
import express from "express";
const app = express();
const prismaClient = new PrismaClient();
app.get('/', (_, res) => {
    res.json({
        message: 'Server is running'
    });
});
app.get("/users", async (_, res) => {
    const users = await prismaClient.user.findMany();
    res.json({
        users,
    });
});
app.post("/user", async (_, res) => {
    const user = await prismaClient.user.create({
        data: {
            username: Math.random().toString(),
            password: Math.random().toString(),
        },
    });
    res.status(201).json({
        user,
    });
});
app.listen(3000, () => {
    console.log('Server is up on port 3000');
});
//# sourceMappingURL=index.js.map