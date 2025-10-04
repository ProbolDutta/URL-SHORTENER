const express = require('express');
const app = express();
const PORT = 8001;

const URL = require('./models/url');
const {connectDB} = require('./connect');

app.use(express.json());

connectDB('mongodb://localhost:27017/url-shortener').then(()=> console.log('DB connected'));

const urlRouter = require('./routes/url');

app.use('/url', urlRouter);

app.get('/:shortId', async (req,res)=>{
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({shortId}, {$push: {visitHistory: {timestamp: Date.now()}}});

    if (!entry) {
        return res.status(404).json({ error: 'Short URL not found' });
    }
    res.redirect(entry.redirectURL);
})

app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`))

