<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Concessionária Ferrari</title>
    <link rel="stylesheet" href="styles.css">  <!-- Corrigido: era "style.css", agora "styles.css" -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/sql-wasm.js"></script>
</head>
<body>
    <header>
        <h1>Concessionária Ferrari</h1>
        <p>Gerencie sua coleção de carros icônicos</p>
    </header>
    
    <main>
        <section id="car-list">
            <h2>Carros Disponíveis</h2>
            <div id="cars-container"></div>
            <button id="add-car-btn" class="btn">Adicionar Novo Carro</button>
            <button id="reset-db-btn" class="btn danger">Resetar Banco (Drop Tabela)</button>
        </section>
        
        <section id="car-form" class="hidden">
            <h2 id="form-title">Adicionar Carro</h2>
            <form id="car-form-element">
                <input type="hidden" id="car-id">
                <label for="modelo">Modelo:</label>
                <input type="text" id="modelo" required>
                
                <label for="ano">Ano:</label>
                <input type="number" id="ano" required>
                
                <label for="preco">Preço (R$):</label>
                <input type="number" id="preco" step="0.01" required>
                
                <label for="descricao">Descrição:</label>
                <textarea id="descricao" required></textarea>
                
                <button type="submit" class="btn">Salvar</button>
                <button type="button" id="cancel-btn" class="btn secondary">Cancelar</button>
            </form>
        </section>
    </main>
    
    <script src="script.js"></script>
</body>
</html>