import { getMongoDbCollection, getObjectId } from '../helpers/db.js';

let collectionFrigo = null;

export async function getAll() {

    const collection = await getMongoDbCollection(collectionFrigo, 'frigoLocations');
    const docs = await collection.find({}).toArray();

    return (docs);
}

export async function get(id) {

    const collection = await getMongoDbCollection(collectionFrigo, 'frigoLocations');
    const docs = await collection.findOne({ _id: getObjectId(id) });

    return (docs);
}