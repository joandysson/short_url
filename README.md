# Short Url

## :boom: Como Executar

- ### **Pré-requisitos**

  - É **necessário** possuir o **[Node.js](https://nodejs.org/en/)** 22.13+ (22 LTS), 24.11+ (24 LTS) ou 26+ instalado no computador
  - É **necessário** possuir o **[Git](https://git-scm.com/)** instalado e configurado no computador
  - Também, é **preciso** ter o gerenciador **[NPM](https://www.npmjs.com/)**. O package-lock.json é o lockfile canônico.

1. Faça um clone do repositório:

```sh
  $ git clone https://github.com/Joandysson/short_url.git
```

2. Configuração de ambiente:

```sh
    Renomear .env.exemple para .env e adicionar configurações de banco de amboente

    TYPEORM_CONNECTION=  ## Driver DB "mysql"|"mariadb"
    TYPEORM_HOST= ## host Database | exemplo 127.0.0.1
    TYPEORM_USERNAME= ## Nome do usuário do banco
    TYPEORM_PASSWORD= ## Senha do banco de dados
    TYPEORM_DATABASE= ## Nome do banco de dados
    TYPEORM_PORT= ## Porta do bando de dados


    HOST= ## host do projeto | exemplo 127.0.0.1
    PORT= ## Porta do projeto | exemplo 3333

    ## As demais configurações são padrões do projeto
    TYPEORM_SYNCHRONIZE=false
    TYPEORM_LOGGING=false


```

3. Executando a Aplicação:

```sh
    # Instalando as dependências do projeto.
    $ npm ci
    # Configurando o banco de dados e criando as tabelas.
    $ npm run typeorm -- migration:run

    # Inicie a API
    $ npm run dev
```

4. Executando no postman:

```sh
    importar "Short Url.postman_collection.json postman" postman realizar as requisções a API
    Documentação Postman "docs/Postman - Documentation short Url.pdf"
```

5. Executando testes:

```sh
    # Executando todos os testes (a integração requer uma instância de banco de testes e a API local).
    $ npm test

    # Somente testes unitários, sem banco:
    $ npm test -- src/tests/unit/gerationShort.test.ts
```


---
<sup>Projeto desenvolvido com por Joandysson Gama </sup>
