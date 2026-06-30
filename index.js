const express=require("express");
const cors=require("cors");
const {MongoClient,ObjectId}=require("mongodb");

const app=express();
app.use(express.json());
app.use(cors());
const url="mongodb://sameera72f50_db_user:o1Jg2cnhxd8CbZ65@ac-kuf4v34-shard-00-00.t25aw8l.mongodb.net:27017,ac-kuf4v34-shard-00-01.t25aw8l.mongodb.net:27017,ac-kuf4v34-shard-00-02.t25aw8l.mongodb.net:27017/?ssl=true&replicaSet=atlas-df3f9j-shard-0&authSource=admin&appName=Cluster0";

app.post("/st",(req,res)=>{
	const con=new MongoClient(url);
	const db=con.db("todo30june26");
	const coll=db.collection("todos");
	const doc={"task":req.body.task};
	coll.insertOne(doc)
	.then(response=>{
		res.send(response);	
	})
	.catch(error=>{
		res.send(error);	
	});

});


app.get("/gt",(req,res)=>{
	const con=new MongoClient(url);
	const db=con.db("todo30june26");
	const coll=db.collection("todos");
	coll.find().toArray()
	.then(response=>{
		res.send(response);	
	})
	.catch(error=>{
		res.send(error);	
	});

});


app.delete("/dt",(req,res)=>{
	const con=new MongoClient(url);
	const db=con.db("todo30june26");
	const coll=db.collection("todos");
	const doc={"_id":new ObjectId(req.body._id)};
	coll.deleteOne(doc)
	.then(response=>{
		res.send(response);	
	})
	.catch(error=>{
		res.send(error);	
	});

});

app.listen(9000,()=>{
	console.log("ready @9000");
});

