const express = require('express')
const app = express()
const port = 9007

app.set('view engine', 'ejs')
app.use(express.urlencoded())
let users =[]
let currentUser = null
const alluser = [
            {'name':"Evans", 'id': '1', 'class':'NodeJS'},
            {'name':"Fedrick", 'id': '2', 'class':'NodeJS'},
            {'name':"Ayo", 'id': '3', 'class':'NodeJS'},
            ]

function isAuthenticated(req, res, next) {
    if (currentUser) return next()
    res.redirect('/login')
}

app.get('/',(req, res)=>{
res.send('Welcome to node class')
})

app.get('/user',(req,res)=>{
    res.json({
        "user": alluser
    })
})

// app.get('/user/:id',(req,res)=>{
//     console.log(req.params);
//     const{id} = req.params
//     const oneuser = alluser[id]
//     console.log(oneuser);
//     res.send(oneuser)
// })

app.get('/user/id/:id', (req, res) => {
    const user = alluser.find(u => u.id === req.params.id);
    user ? res.json(user) : res.status(404).send('User not found');
});


app.get('/home', isAuthenticated, (req, res) => {
    res.render('home', { user: currentUser, alluser })
})

app.get('/signup', (req, res) => {
res.render('signup')
})

app.get('/login', (req, res) => {
    const error = req.query.error
    res.render('login', { error })
})

app.post('/user/login', (req, res) => {
    const { email, password } = req.body
    const found = users.find(u => u.email === email && u.password === password)
    if (found) {
        currentUser = email
        return res.redirect('/home')
    }
    res.redirect('/login?error=1')
})

app.get('/logout', (req, res) => {
    currentUser = null
    res.redirect('/login')
})

app.post('/user/signup', (req, res) => {
console.log(req.body);
users.push(req.body)
currentUser = req.body.email
console.log(users, 'All registered users');
res.redirect('/home')

})

app.listen(port,()=>{
console.log(`Server is running on port ${port}`);
})



// const username = 'Evans'

// console.log(username, 'show the value of username');


// const array = ['apple', 'banana', 'cherry'];
// array.push('orange')
// console.log(array);