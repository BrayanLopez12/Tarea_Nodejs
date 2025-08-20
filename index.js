import express from 'express';
import {Crud} from './controllers/crud.js';

const app_e = express();

app_e.use(express.urlencoded({ extended: false }));
app_e.use(express.json());

app_e.set('view engine', 'ejs')

app_e.listen('8084',function(){
    console.log('Aplicacion Iniciadda : http://localhost:8084/')
})

app_e.get('/', Crud.leer);
app_e.get('/tipos-sangre', Crud.leerTiposSangre);
app_e.post('/agregar', Crud.mae);