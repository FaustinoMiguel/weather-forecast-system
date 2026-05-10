# Entrega - Sistema de Previsao do Tempo

Repositorio GitHub:

https://github.com/FaustinoMiguel/weather-forecast-system

## Projeto desenvolvido

Sistema web de previsao do tempo desenvolvido para o Lab #04 de Engenharia de Software II, seguindo o tema "Sistema de Previsao do Tempo".

## Tecnologias

- Frontend: Angular
- Backend: PHP puro
- Base de dados: MySQL
- API externa: Open-Meteo
- Versionamento: Git e GitHub

## Funcionalidades implementadas

- Registo de utilizador
- Login
- Logout
- Recuperacao de senha
- Tipos de utilizador: estudante e administrador
- Consulta de previsao meteorologica
- CRUD de localizacoes favoritas
- CRUD de alertas meteorologicos
- Modo claro e modo escuro
- Idiomas portugues e ingles
- Interface responsiva
- Exportacao de dados em CSV
- Relatorio textual
- Backend com endpoints JSON
- Script SQL com tabelas relacionais

## Pastas principais

```text
src/app              Frontend Angular
backend/api          Endpoints PHP
backend/config       Configuracao da base de dados
backend/services     Servico da API externa
database/schema.sql  Script da base de dados
docs/technical.md    Documento tecnico resumido
```

## Como executar o frontend

```bash
npm install
npm start
```

Ou, depois de compilar:

```bash
npm run build
npm run serve:dist
```

## Como preparar a base de dados

Instalar XAMPP ou outro ambiente com PHP e MySQL.

Depois importar:

```text
database/schema.sql
```

Base de dados esperada:

```text
weather_forecast_system
```

## Observacao final

O frontend foi compilado com sucesso. O backend PHP e a base de dados estao implementados no codigo, mas a execucao real do backend depende da instalacao local de PHP e MySQL no computador onde o projeto sera testado.

