# Como executar com XAMPP

## 1. Preparar MySQL

No XAMPP Control Panel, inicie o MySQL. Se a porta 3306 estiver ocupada por outro servico chamado `MySQL80`, use uma das opcoes:

- Parar o servico `MySQL80` no Windows Services e iniciar o MySQL do XAMPP.
- Ou usar a senha do `root` do MySQL80 e configurar `DB_PASS`.

## 2. Importar a base de dados

No phpMyAdmin, importe:

```text
database/schema.sql
```

Ou pelo terminal:

```powershell
& "C:\xampp\mysql\bin\mysql.exe" -u root < database\schema.sql
```

Se o MySQL tiver senha:

```powershell
& "C:\xampp\mysql\bin\mysql.exe" -u root -p < database\schema.sql
```

## 3. Configurar senha se necessario

Se o MySQL usar senha, defina antes de iniciar o servidor PHP:

```powershell
$env:DB_PASS="a_senha_do_mysql"
```

Tambem pode alterar `DB_USER`, `DB_HOST`, `DB_PORT` e `DB_NAME` se necessario.

## 4. Compilar e executar

```powershell
npm install
npm run build
& "C:\xampp\php\php.exe" -S 127.0.0.1:8000 router.php
```

Abra:

```text
http://127.0.0.1:8000
```

## Credenciais demo

```text
Email: demo@isptec.co.ao
Senha: 123456
```

```text
Email: admin@isptec.co.ao
Senha: 123456
```

## Endpoints uteis

```text
http://127.0.0.1:8000/backend/api/weather.php?city=Luanda
http://127.0.0.1:8000/backend/api/auth.php?action=login
http://127.0.0.1:8000/backend/api/locations.php
http://127.0.0.1:8000/backend/api/alerts.php
```

