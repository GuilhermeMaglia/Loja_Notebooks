import { prisma } from "../../lib/prisma"
import { Router } from "express"

const router = Router()

router.get("/", async (req, res) => {
    try {
        const notebooks = await prisma.notebook.findMany()
        res.status(200).json(notebooks)
    } catch (error) {
        res.status(500).json({ erro: "Erro no servidor" })
    }
})


router.post("/", async (req, res) => {
    const { modelo, marca, processador, preco, quant } = req.body

    if (!modelo || !marca || !processador || !preco || !quant) {
        res.status(400).json({ erro: "Informe modelo, marca, processador, preco, quant" })
        return
    }

    try {
        const notebook = await prisma.notebook.create({
            data: { modelo, marca, processador, preco, quant }
        })
        res.status(201).json(notebook)
    } catch (error) {
        res.status(500).json({ error })
    }
})


router.put("/:id", async (req, res) => {

    const { id } = req.params

    const {  modelo, marca, processador, preco, quant } = req.body

    if (!modelo || !marca || !processador || !preco || !quant) {
        res.status(400).json({ erro: "Informe  modelo, marca, processador, preco, quant" })
        return
    }

    try {
        const notebook = await prisma.notebook.update({
            where: { id: Number(id) },
            data: {  modelo, marca, processador, preco, quant }
        })
        res.status(200).json(notebook)
    } catch (error) {
        res.status(500).json({ erro: error })
    }
})

router.delete("/:id", async (req, res) => {

    const { id } = req.params

 
    try {
        const notebook = await prisma.notebook.delete({
            where: { id: Number(id) }
        })
        res.status(200).json(notebook)
    } catch (error) {
        res.status(500).json({ erro: error })
    }
})

router.get("/ordenados/preco", async (req, res) => {
    try {
        const notebooks = await prisma.notebook.findMany({
            select: {
                marca: true,
                modelo: true,
                preco: true
            },
            orderBy: {
                preco: "asc"
            }
        })
        res.status(200).json(notebooks)
    } catch (error) {
        res.status(500).json({ erro: "Erro ao buscar notebooks ordenados" })
    }
})

router.get("/estoque/stats", async (req, res) => {
    try {
        const notebooks = await prisma.notebook.aggregate({
            _avg: {
                preco: true
            },
            _sum: {
                quant: true
            }
        })
        res.status(200).json(notebooks)
    } catch (error) {
        res.status(500).json({erro: "Erro ao consultar status do estoque"})
    }
})


export default router