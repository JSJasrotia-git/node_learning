const router = require("express").Router();
router.get("/ping",(req,res)=>{
    res.send("Pong");
});
router.post("/pong",(req,res)=>{
    const request = req.body;
    if(request.ping){
        res.json(request);
    }
    else{
        res.status(400).json({Error: "Not Allowed"})
    }
});
router.patch("/pingpong",(req,res)=>{
    const request = req.body;
    if(request._id == "ping"){
        res.json({"Response":"Ping Pong"});
    }
    else{
        res.status(400).json({Error: "Not Allowed"})
    }
});
module.exports = router;

