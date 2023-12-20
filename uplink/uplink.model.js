import { getMongoDbCollection } from '../helpers/db.js';

let collectionUplink = null;

export async function getAll() {

    const collection = await getMongoDbCollection(collectionUplink, 'uplink');

    const docs = await collection.find({})
        .project({
            metadata: 1,
            'uplink_data.uplink_message.decoded_payload': 1
        }).toArray();

    return (docs);
}

export async function get(id) {

    const collection = await getMongoDbCollection(collectionUplink, 'uplink');
    const docs = await collection.find({ metadata: id })
        .project({
            metadata: 1,
            'uplink_data.uplink_message.decoded_payload': 1
        }).toArray();

    return (docs);
}