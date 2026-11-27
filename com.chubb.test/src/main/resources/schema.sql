CREATE TABLE client (
                        id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                        first_name VARCHAR(60),
                        last_name VARCHAR(60),
                        surname VARCHAR(60),
                        phone VARCHAR(60),
                        email VARCHAR(60)
);