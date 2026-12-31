import {MongoClient} from "mongodb"  // mongoclient is a class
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


