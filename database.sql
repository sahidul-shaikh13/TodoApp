CREATE DATABASE IF NOT EXISTS todos;

USE todos;

CREATE TABLE todoitem(
    todo_id SERIAL  PRIMARY KEY,
    description VARCHAR(255)
)