// Inicializar SQLite com sql.js
let db;
const SQL = window.SQL;
const config = {
    locateFile: filename => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${filename}`
};

// Tratamento de erro para carregamento do sql.js
SQL(config).then(sql => {
    console.log('sql.js carregado com sucesso.');
    db = new sql.Database();
    
    // Criar tabela e inserir dados iniciais
    db.run(`
        CREATE TABLE IF NOT EXISTS carros (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            modelo TEXT NOT NULL,
            ano INTEGER NOT NULL,
            preco REAL NOT NULL,
            descricao TEXT NOT NULL
        )
    `);
    
    // Inserir dados iniciais (Insert)
    db.run("INSERT OR IGNORE INTO carros (modelo, ano, preco, descricao) VALUES (?, ?, ?, ?)", 
        ['Ferrari 488 Spider', 2019, 2500000.00, 'Esportivo conversível com motor V8 turbo.']);
    db.run("INSERT OR IGNORE INTO carros (modelo, ano, preco, descricao) VALUES (?, ?, ?, ?)", 
        ['Ferrari SF90 Stradale', 2021, 5000000.00, 'Híbrido plug-in com 986 cv.']);
    
    loadCars(); // Carregar lista inicial
}).catch(err => {
    console.error('Erro ao carregar sql.js:', err);
    alert('Erro: Seu navegador não suporta WebAssembly ou houve problema no carregamento do SQLite. Tente um navegador moderno como Chrome.');
});

// Função para carregar carros (Select)
function loadCars() {
    if (!db) {
        console.error('Banco de dados não inicializado.');
        return;
    }
    const carsContainer = document.getElementById('cars-container');
    carsContainer.innerHTML = '';
    
    const stmt = db.prepare("SELECT * FROM carros");
    while (stmt.step()) {
        const row = stmt.getAsObject();
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            <h3>${row.modelo}</h3>
            <p>Ano: ${row.ano}</p>
            <p>Preço: R$ ${row.preco.toFixed(2)}</p>
            <p>${row.descricao}</p>
            <button class="btn" onclick="editCar(${row.id})">Editar</button>
            <button class="btn danger" onclick="deleteCar(${row.id})">Deletar</button>
        `;
        carsContainer.appendChild(carCard);
    }
    stmt.free();
}

// Função para adicionar/editar carro (Insert/Update)
document.getElementById('car-form-element').addEventListener('submit', function(e) {
    e.preventDefault();
    if (!db) {
        alert('Banco de dados não inicializado.');
        return;
    }
    const id = document.getElementById('car-id').value;
    const modelo = document.getElementById('modelo').value;
    const ano = document.getElementById('ano').value;
    const preco = document.getElementById('preco').value;
    const descricao = document.getElementById('descricao').value;
    
    if (id) {
        // Update
        db.run("UPDATE carros SET modelo=?, ano=?, preco=?, descricao=? WHERE id=?", 
            [modelo, ano, preco, descricao, id]);
    } else {
        // Insert
        db.run("INSERT INTO carros (modelo, ano, preco, descricao) VALUES (?, ?, ?, ?)", 
            [modelo, ano, preco, descricao]);
    }
    
    resetForm();
    loadCars();
});

// Função para editar carro
function editCar(id) {
    if (!db) {
        alert('Banco de dados não inicializado.');
        return;
    }
    const stmt = db.prepare("SELECT * FROM carros WHERE id=?");
    stmt.bind([id]);
    if (stmt.step()) {
        const row = stmt.getAsObject();
        document.getElementById('car-id').value = row.id;
        document.getElementById('modelo').value = row.modelo;
        document.getElementById('ano').value = row.ano;
        document.getElementById('preco').value = row.preco;
        document.getElementById('descricao').value = row.descricao;
        document.getElementById('form-title').textContent = 'Editar Carro';
        document.getElementById('car-form').classList.remove('hidden');
    }
    stmt.free();
}

// Função para deletar carro (Delete)
function deleteCar(id) {
    if (!db) {
        alert('Banco de dados não inicializado.');
        return;
    }
    if (confirm('Tem certeza que deseja deletar este carro?')) {
        db.run("DELETE FROM carros WHERE id=?", [id]);
        loadCars();
    }
}

// Função para resetar banco (Drop)
document.getElementById('reset-db-btn').addEventListener('click', function() {
    if (!db) {
        alert('Banco de dados não inicializado.');
        return;
    }
    if (confirm('Isso irá dropar a tabela e recriar. Todos os dados serão perdidos!')) {
        db.run("DROP TABLE IF EXISTS carros");
        db.run(`
            CREATE TABLE carros (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                modelo TEXT NOT NULL,
                ano INTEGER NOT NULL,
                preco REAL NOT NULL,
                descricao TEXT NOT NULL
            )
        `);
        loadCars();
    }
});

// Mostrar formulário para adicionar
document.getElementById('add-car-btn').addEventListener('click', function() {
    resetForm();
    document.getElementById('form-title').textContent = 'Adicionar Carro';
    document.getElementById('car-form').classList.remove('hidden');
});

// Cancelar formulário
document.getElementById('cancel-btn').addEventListener('click', resetForm);

function resetForm() {
    document.getElementById('car-form-element').reset();
    document.getElementById('car-id').value = '';
    document.getElementById('car-form').classList.add('hidden');
}