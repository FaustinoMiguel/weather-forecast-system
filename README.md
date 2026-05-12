# Sistema de Previsao do Tempo

Projeto do Lab #04 de Engenharia de Software II: sistema web de previsao do tempo feito com Angular, PHP puro e base de dados relacional SQL.

## Funcionalidades

- Registo, login, logout e recuperacao de senha.
- Distincao entre utilizador estudante e administrador.
- Consulta de previsao meteorologica de 7 dias pela API externa Open-Meteo.
- CRUD de localizacoes favoritas.
- CRUD de alertas meteorologicos.
- Interface responsiva.
- Modo claro e modo escuro.
- Multilingue: portugues e ingles.
- Exportacao de previsao em CSV e relatorio textual.
- Backend com endpoints HTTP JSON em PHP puro.
- Base de dados MySQL com cinco tabelas relacionais.

## Estrutura

```text
src/app/core        Servicos, modelos, autenticacao, tema e idioma
src/app/shared      Componentes reutilizaveis
backend/api         Endpoints PHP JSON
backend/config      Configuracao da base de dados
backend/helpers     Resposta HTTP e autenticacao
backend/services    Integracao com API externa
database/schema.sql Script da base de dados
docs/technical.md   Documento tecnico resumido
```

## Executar o frontend

```bash
npm install
npm start
```

O Angular fica em `http://localhost:4200`.

Depois de compilar, tambem pode servir a pasta `dist` com:

```bash
npm run serve:dist
```

Para executar frontend compilado e backend PHP juntos no mesmo endereco:

```bash
npm run build
php -S 127.0.0.1:8000 router.php
```

Com XAMPP no Windows, caso `php` nao esteja no PATH:

```powershell
& "C:\xampp\php\php.exe" -S 127.0.0.1:8000 router.php
```

Esta e a forma recomendada para apresentar o projeto com XAMPP, porque serve o frontend compilado e os endpoints PHP no mesmo endereco.

## Executar o backend

Instale PHP e MySQL, crie a base de dados com:

```bash
mysql -u root -p < database/schema.sql
```

Depois execute o backend na raiz do projeto:

```bash
php -S localhost:8000
```

Em desenvolvimento, configure proxy ou coloque o projeto num servidor Apache/XAMPP para que `/backend/api` seja servido no mesmo dominio do Angular.

Guia especifico para XAMPP: [docs/run-xampp.md](docs/run-xampp.md).

Nota: se existir um servico `MySQL80` ativo na porta 3306, o cliente MySQL do XAMPP pode mostrar erro `caching_sha2_password`. Nesse caso, pare o `MySQL80` e use o MySQL do XAMPP, ou importe o script com o cliente do MySQL 8 e configure `DB_PASS`.

## Variaveis de ambiente

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=weather_forecast_system
DB_USER=root
DB_PASS=
```
