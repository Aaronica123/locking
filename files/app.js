import express from 'express';
import read from './actions/file1.js';
import write from './actions/file1.js';
import create_tr from './actions/tr/f1.js';
import { read_tr } from './actions/tr/f1.js';
const app=express();
app.use(express.json());
app.get("/read",read);
app.post("/write",write);
app.post("/create_tr",create_tr);
app.get("/read_tr",read_tr);

export default app;