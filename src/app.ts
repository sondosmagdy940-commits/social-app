import './lib/DB/connection'
import express from 'express';
import {router}from './route';

const app = express();
export function createApp(){
    app.use(express.json());
    app.use('/api',router);
    return app;
}


app.listen(3000, () => {
    console.log("server is running on port 3000");
});