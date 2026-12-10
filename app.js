const express= require('express');
const app = express();
app.get('/', (req, res) => {
    res.json({message: 'Aplication Running'});
});
module.exports = app;