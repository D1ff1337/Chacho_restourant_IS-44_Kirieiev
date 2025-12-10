const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors()); 
app.use(express.json());


const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      
    password: '',      
    database: 'chacho_rest'
});


db.connect((err) => {
    if (err) {
        console.error('Ошибка подключения к БД:', err);
    } else {
        console.log('Подключено к MySQL (chacho_rest)');
    }
});


app.get('/api/data', (req, res) => {
    const sql = 'SELECT * FROM products'; 
    
    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results); 
    });
});

app.get('/api/dishes', (req, res) => {
   
    const sql = 'SELECT * FROM dishes'; 
    
    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Ошибка при получении данных' });
        }
        res.json(results); 
    });
});

app.listen(3000, () => {
    console.log('Сервер запущен: http://localhost:3000');
});

async function getDishes() {
    try {
       
        const response = await fetch('http://localhost:3000/api/dishes');
        
        if (!response.ok) {
            throw new Error('Сервер не ответил');
        }

        const dishes = await response.json();
        
        console.log('Ура! Блюда получены:', dishes);
        
   
        
    } catch (error) {
        console.error('Ошибка:', error);
    }
}


getDishes();