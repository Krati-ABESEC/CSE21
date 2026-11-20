import express from "express"
import cors from "cors"
import fs from "fs"

const app= express();
app.use(express.json());
app.use(cors());


app.use("/Files",express.static("Files"));

app.get("/api/login", (req,res)=>{
    const data= fs.readFileSync("studentlogin.json", "utf-8");
    const response= JSON.parse(data);

    res.json(response);
});

app.post("/api/login", (req,res)=>{
    const data= fs.readFileSync("studentlogin.json", "utf-8")
    const response= JSON.parse(data);

    let newStudent={
        id: response.length+1,
        username: req.body.username,
        email: req.body.email,
        password: req.body.password
    }

    response.push(newStudent);
    fs.writeFileSync("studentlogin.json", JSON.stringify(response,null,2));
    res.json(newStudent);
});


app.listen(5000, ()=>{
    console.log("serving the page at 5000");
})