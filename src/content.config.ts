import { file } from 'astro/loaders';
import {z, defineCollection } from 'astro:content';

const recetas = defineCollection({
    loader: file('src/data/recetas.json'),
    schema: z.object({
        imagen: z.string(),
        nombre: z.string(),
        ingredientes: z.array(z.string()),
        preparacion: z.string(),
    })
})

export const collections = {recetas}