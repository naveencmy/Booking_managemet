const express=require("express");
const body=require("body-parser");
const cors=require("cors");
const app=express();
const {Pool}=require("pg");
app.use(body.json());
app.use(cors());
const pool= new Pool({
    user:'postgres',
    host:'localhost',
    database:'booking',
    password:'2007',
    port:5432
});
pool.connect();
app.post("/booking_slot",(req,res)=>{
    const{date,username,phone,slottime,amount,status}=req.body;
})