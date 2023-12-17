import { MongoClient } from 'mongodb';

async function getMongoDbCollection(collection, collectionName) {
  
  if (collection) return collection;

  const client = new MongoClient(process.env.MONGODB_CONNECTION_URI);
  await client.connect();
  const db = client.db(process.env.MONGODB_DB_NAME);
  collection = db.collection(collectionName);

  return collection;
}

export default getMongoDbCollection;