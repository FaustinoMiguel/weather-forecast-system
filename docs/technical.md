# Documento Tecnico

## Descricao

O Sistema de Previsao do Tempo permite que utilizadores autenticados consultem previsoes meteorologicas, guardem cidades favoritas, configurem alertas e exportem informacao para apoio a decisao.

## Decisoes tecnicas

O frontend foi desenvolvido em Angular com componentes standalone, servicos para API, autenticacao, internacionalizacao e tema. O backend usa PHP puro com PDO para acesso a dados e endpoints JSON. A previsao meteorologica e obtida pela API externa Open-Meteo.

## Base de dados

A base relacional MySQL contem as tabelas `users`, `password_resets`, `saved_locations`, `weather_alerts` e `weather_reports`. As tabelas de localizacoes, alertas e relatorios possuem chaves estrangeiras para `users`.

## Funcionalidades obrigatorias

- Autenticacao: registo, login, logout e recuperacao de senha.
- CRUD: localizacoes favoritas e alertas meteorologicos.
- API externa: Open-Meteo.
- UI responsiva: layouts adaptados para desktop e mobile.
- Tema claro/escuro: alternancia funcional com persistencia local.
- Idiomas: portugues e ingles.
- Exportacao: CSV da previsao e relatorio textual.
- Permissoes: roles `student` e `admin`.

## Dificuldades

A execucao completa depende das credenciais corretas do MySQL local. O servidor PHP e a consulta real da API externa Open-Meteo foram validados; login e CRUD reais exigem que `database/schema.sql` seja importado no MySQL usado pelo backend.
