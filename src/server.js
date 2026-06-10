import express from "express"

import { prisma } from "./lib/prisma.ts"

const app = express()
const PORT = 3000

app.use(express.json())

app.get("/", async (req, res) => {
    const user = await prisma.user.findMany()
    res.json(user)
})

app.post("/user", async (req, res) => {
    const { name, email, role } = req.body
    const user = await prisma.user.create({
        data: {
            name,
            email,
            role
        }
    })
    res.status(201).json(user)
})

app.post("/Post", async (req, res) => {
    const { title, content, authorId } = req.body
    const post = await prisma.post.create({
        data: {
            title,
            authorId
        }
    })
    res.status(201).json(post)
})

app.get("/User", async (req, res) => {
    const users = await prisma.user.findMany({
        include: {
            posts: true
        }
    })
    res.json(users)
})

app.listen(PORT, () => {
  console.log("servidor rodando");
});