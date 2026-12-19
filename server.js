const express = require('express');
const book = require('./router/books');

const app = express();

app.use('/books', book);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})
