import express from 'express';import mongoose from 'mongoose';import cors from 'cors';import dotenv from 'dotenv';dotenv.config();
const app=express();app.use(cors());app.use(express.json());
const schema=new mongoose.Schema({title:{type:String,required:true,trim:true},load:{type:Number,required:true,min:0},reps:{type:Number,required:true,min:1}},{timestamps:true});
const Workout=mongoose.model('Workout',schema);
app.get('/api/workouts',async(_q,r)=>r.json(await Workout.find().sort({createdAt:-1})));
app.post('/api/workouts',async(q,r)=>{try{const{title,load,reps}=q.body;if(!title?.trim()||load===undefined||reps===undefined)return r.status(400).json({error:'Title, load and reps are required'});r.status(201).json(await Workout.create({title:title.trim(),load:Number(load),reps:Number(reps)}))}catch(e){r.status(400).json({error:e.message})}});
app.delete('/api/workouts/:id',async(q,r)=>{try{const x=await Workout.findByIdAndDelete(q.params.id);if(!x)return r.status(404).json({error:'Workout not found'});r.json({message:'Deleted'})}catch{r.status(400).json({error:'Invalid ID'})}});
mongoose.connect(process.env.MONGO_URI||'mongodb://127.0.0.1:27017/workout_buddy').then(()=>app.listen(process.env.PORT||5000,()=>console.log('API running'))).catch(console.error);