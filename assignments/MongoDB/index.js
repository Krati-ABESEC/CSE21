import {MongoClient} from "mongodb"  // mongoclient is a class

const url="mongodb+srv://kratiagarwal7812_db_user:YK47Oxfw6WARSrdM@cluster0.xmionm3.mongodb.net"
const client= new MongoClient(url)

const dbName= "StudentDB"
async function dbConnect() {
    try{
        await client.connect();
        console.log("connected to mongodb atlas");
    }
    catch(err){
        console.log("Some error has occurred during connecting to mongodb atlas: ", err);
    };
}

dbConnect();


