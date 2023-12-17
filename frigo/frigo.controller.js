import { getAll, get } from './frigo.model.js';

export async function listAction(request, response) {
    const frigos = await getAll(1);
    response.json(frigos);
}

export async function detailAction(request, response) {
    const frigo = await get(request.params.id);
    response.json(frigo);
}