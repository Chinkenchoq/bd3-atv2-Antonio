/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

const database = 'BD3-NoSQL-Produtos';
const collection = 'bd3-nosql-atv7';

// Create a new database.
use(database);

// Create a new collection.
db.createCollection(collection);


db["bd3-nosql-atv7"].insertMany(
    [
  {
    "cod_produto": 1,
    "nome_produto": "Notebook Dell Inspiron",
    "desc_produto": "Notebook com 8GB RAM e SSD 256GB",
    "valor": 950.00
  },
  {
    "cod_produto": 2,
    "nome_produto": "Smartphone Samsung Galaxy A34",
    "desc_produto": "Celular com tela AMOLED e 128GB",
    "valor": 780.50
  },
  {
    "cod_produto": 3,
    "nome_produto": "Monitor LG 24 polegadas",
    "desc_produto": "Monitor Full HD IPS",
    "valor": 620.99
  },
  {
    "cod_produto": 4,
    "nome_produto": "Teclado Mecânico Redragon",
    "desc_produto": "Teclado gamer com iluminação RGB",
    "valor": 250.75
  },
  {
    "cod_produto": 5,
    "nome_produto": "Mouse Logitech G502",
    "desc_produto": "Mouse gamer com alta precisão",
    "valor": 320.40
  },
  {
    "cod_produto": 6,
    "nome_produto": "Headset HyperX Cloud",
    "desc_produto": "Headset com som surround",
    "valor": 410.30
  },
  {
    "cod_produto": 7,
    "nome_produto": "Impressora HP DeskJet",
    "desc_produto": "Impressora multifuncional Wi-Fi",
    "valor": 540.00
  },
  {
    "cod_produto": 8,
    "nome_produto": "Tablet Lenovo Tab M10",
    "desc_produto": "Tablet com tela de 10 polegadas",
    "valor": 690.89
  },
  {
    "cod_produto": 9,
    "nome_produto": "Smartwatch Xiaomi Mi Band 7",
    "desc_produto": "Relógio inteligente com monitoramento",
    "valor": 199.99
  },
  {
    "cod_produto": 10,
    "nome_produto": "Caixa de Som JBL Flip 5",
    "desc_produto": "Caixa de som portátil Bluetooth",
    "valor": 880.00
  }
]
)



db.['BD3-NoSQL-Produtos'].find( { valor: { $lt: 700 } } );



db["bd3-nosql-atv7"].find(
    {
        $and:[
            
            {valor:{$lt:450}}
        ]
    }
);









db["bd3-nosql-atv7"].find(
    {
        $and:[
            
            {valor:{$gte:500}},
            {valor:{$lte:950}}
        ]
    }
);

