# SQL-Lesson-05

**PREVIOUSLY**
- Running SQL queries from Node

**TODAY**
- ORM with Sequalize

## ORM

- ODM: Object-Document Mapping (MongoDB / NoSQL) -> mongoose
- ORM: Object-Relational Mapping (PostgreSQL / SQL) -> Sequalize

- SQL databases work with data using `tables`, `rows`, `columns`, etc
- But in JS/TS it's nice to use Objects, Arrays, methods etc for data
- ORMs are a way to bridge this gap
- They allow us to use JS/TS objects to **interact** with databases
- They allow us to write code like this:

    ```javascript
    // create a new user
    const jane = await User.create({ name: 'Jane' }); 

    // Find all users
    const users = await User.findAll(); 

    // Find a user by ID
    const project = await Project.findByPk(123);

    ```
- That translates (or maps) into SQL like this:

    ```sql
    --create a new user
    INSERT INTO users (name) VALUES ('Jane');

    -- Find all users
    SELECT * FROM users;

    --Find a user by ID
    SELECT * FROM project WHERE id = 123;
    ```

- The ORM can take care of some of  the more complex SQL for us
    - This also can protect us 

- Using an ORM (or similar) is very common in backend development
- This is also done a lt in other languages
    - In JAVA, Hibernate is a popular ORM
    - In C#, Entity Framawork is a popular ORM
    - In Python, Laravel has an ORM 
    - In PHP, Laravel has an ORM
    - In Ruby, Rails has an ORM

## Sequalize

- The ORM we will use is called **Sequelize**, a popular ORM for Node.js
- Sequelize is a promise-based ORM for many different SQL servers
    - Postgresql
    - MySQL/MariaDB
    - SQLite
    - Microsoft SQL Server

- We will continue to use PostgreSQL
    - (if you want extra self-study, learning SQLite is a very good idea)

- Sequelize also has a nice documentation!
    - https://www.npmjs.com/package/sequelize
    - htpps://sequelize.org/

## Review

- A program wuth Sequelize can be broken down into parts:
    - Prepare the database connection
    - Define and initialize model(s)
    - Connect to the database
    - Synchronize the model(s) with the database

- Using Models with TypeScript is tricky
    - There are examples in the Siequelize documentation
    - Let's code another example together
    - This tine we will split the code into multiple files

## Wrap-up
- An ORM is a way to use JS/TS objects to interact with databases
- Sequelize is promise-based ORM that works with many different SQL servers

## Exercises
- https://classroom.github.com/a/5ZZW2hWu


## Self-study prompts
- Maybe have a look at SQLite when you have extra time, it's cool and popular
- How can you execute a TS file using the "run file" feature in VS Code?