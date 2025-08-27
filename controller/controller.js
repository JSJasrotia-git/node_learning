const express = require ("express");
const router = express.Router();
const db=require("../DB/db");
const bodyParser = require("body-parser");
//router.use(cors());
router.use(bodyParser.json());
router.use(bodyParser.urlencoded({
    extended:true,
}));


//get
router.get("/api/v1/accounts",(req,res)=>{
    const sql = "select * from public.user"
    db.query(sql,(err,result)=>{
        if(err) throw res.json(err);
        return res.status(200).json(result.rows);
    })
})

//post
router.post("/api/v1/accounts",(req,res)=>{
    const {id,name,age}=req.body;
    const sql = "insert into public.user(id, name, age) VALUES ($1,$2,$3) RETURNING *";
    db.query(sql,[id,name,age],(err,result)=>{
        if(err) throw res.json(err);
        return res.status(201).json(result.rows);
    })
})

//put
router.put("/api/v1/accounts/:id",(req,res)=>{
    const accId = Number(req.params.id);
    const {name,age}=req.body;
    const sql = "update public.user SET name=$1,age=$2 Where id=$3";
    db.query(sql,[name,age,accId],(err,result)=>{
        if(err) throw res.json(err);
        return res.status(200).json(result.rows);
    })
})


//delete
router.delete("/api/v1/accounts/:id",(req,res)=>{
    const accId = Number(req.params.id);
    const sql = "delete from public.user Where id = $1";
    db.query(sql,[accId],(err,result)=>{
        if(err) throw res.json(err);
        return res.status(200).json(result.rows);
    })
})

module.exports=router;
