import { prisma } from "../lib/prisma";
import { type Prisma } from "../generated/prisma/client"

const notebooks: Prisma.NotebookCreateInput[]  = [
    {
        modelo: "Apire Go 15",
        marca: "Acer",
        processador: "Intel",
        preco: 2800,
        quant: 3
    },
    { 
        modelo: "Vivobook 15", 
        marca: "Asus", 
        processador: "Intel", 
        preco: 3200, 
        quant: 5 
    },
    { 
        modelo: "IdeaPad 3", 
        marca: "Lenovo", 
        processador: "Amd", 
        preco: 2900, 
        quant: 8 
    },
    { 
        modelo: "Inspiron 15", 
        marca: "Dell", 
        processador: "Intel", 
        preco: 3500, 
        quant: 4 
    },
    { 
        modelo: "Galaxy Book3", 
        marca: "Samsung", 
        processador: "Intel", 
        preco: 3800, 
        quant: 6 
    },
    { 
        modelo: "Nitro 5", 
        marca: "Acer", 
        processador: "Amd", 
        preco: 4500, 
        quant: 2 
    },
    { 
        modelo: "ThinkPad E14",
        marca: "Lenovo", processador: "Intel", preco: 5200, quant: 3
    },
    { 
        modelo: "Zenbook 14",   
        marca: "Asus", 
        processador: "Amd", 
        preco: 5800, 
        quant: 2 
    },
    { 
        modelo: "Vostro 3520", 
        marca: "Dell", 
        processador: "Intel", 
        preco: 3100, 
        quant: 7 
    },
    {   
        modelo: "Modern 15", 
        marca: "MSI", 
        processador: "Intel", 
        preco: 4200, 
        quant: 3 
    },
    { 
        modelo: "Legion Slim 5", 
        marca: "Lenovo", 
        processador: "Amd", 
        preco: 7500, 
        quant: 1 
    },
    { 
        modelo: "Swift 3", 
        marca: "Acer", 
        processador: "Intel", 
        preco: 3900, 
        quant: 4 
    },
    { 
        modelo: "Pavilion x360",
        marca: "HP", 
        processador: "Intel", 
        preco: 3600, 
        quant: 5 
    },
    { 
        modelo: "Victus 16", 
        marca: "HP", 
        processador: "Amd", 
        preco: 4800, 
        quant: 3 
    },
    { 
        modelo: "Book 2 Business", 
        marca: "Samsung", 
        processador: "Intel", 
        preco: 3400, 
        quant: 10 
    },
    { 
        modelo: "Katana GF66", 
        marca: "MSI", 
        processador: "Intel", 
        preco: 6200, 
        quant: 2 
    },
    { 
        modelo: "TUF Gaming F15", 
        marca: "Asus", 
        processador: "Intel", 
        preco: 5100, 
        quant: 4 
    },
    { 
        modelo: "Latitude 3440", 
        marca: "Dell", 
        processador: "Intel", 
        preco: 4100, 
        quant: 6 
    },
    { 
        modelo: "Yoga 7i", 
        marca: "Lenovo", 
        processador: "Intel", 
        preco: 6900, 
        quant: 2 
    },
    { 
        modelo: "Rog Zephyrus", 
        marca: "Asus", 
        processador: "Amd", 
        preco: 8900, 
        quant: 1 
    },
    { 
        modelo: "250 G9", 
        marca: "HP", 
        processador: "Intel", 
        preco: 2700, 
        quant: 12 
    }
];


async function main() {
    try {
        await prisma.notebook.createMany({ data: notebooks })
        console.log(`${notebooks.length} Notebooks Cadastrados...`)
    } catch (error) {
        console.error("Erro nas Inclusões (Seeds):", error);
        throw error;
    } finally {
        await prisma.$disconnect();
    }
}

await main()
