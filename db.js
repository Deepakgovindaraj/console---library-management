const mongodb = require('mongodb');
const MongoClient = mongodb.MongoClient;

async function getDB(){
    const client = await MongoClient.connect('mongodb://127.0.0.1:27017/');
    const db = client.db('library');
    if(!db){
        console.log('Database not found');
    }
    return db;
}
module.exports = {getDB};