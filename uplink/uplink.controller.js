import { getAll, get } from './uplink.model.js';

export async function listAction(request, response) {
    const uplinks = await getAll(1);
    response.json(uplinks);
}

export async function detailAction(request, response) {
    const uplink = await get(request.params.id);
    response.json(uplink);
}