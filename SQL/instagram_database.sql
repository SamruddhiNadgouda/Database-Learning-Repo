CREATE DATABASE IF NOT EXISTS instagram;
USE instagram;

CREATE TABLE user(
	id INT,
    name VARCHAR(20) NOT NULL,
    age INT,
    email VARCHAR(30) NOT NULL,
    followers INT DEFAULT 0,
    following INT,
    CONSTRAINT age_check CHECK (age >=13),
    PRIMARY KEY(id)
);

INSERT INTO user
(id, age, name, email, followers, following)
VALUES
(1, 21, "Samu", "samruddhinadgouda29@gmail.com", 192, 221),
(2, 26, "Nick", "nikhilpawar29@gmail.com", 435, 571);

SELECT * FROM user;
SELECT id, name, email from user;
SELECT * FROM user
WHERE followers >= 200;

INSERT INTO user
(id, age, name, email, followers, following)
VALUES
(3, 21, "Veda", "vedantikawagh04@gmail.com", 200, 345),
(4, 16, "Shri", "shrinikeshnadgouda21@gmail.com", 785, 500),
(5, 20, "Siddhi", "siddhishinde21@gmail.com", 300, 654);

SELECT name, age, email
FROM user 
WHERE age > 17 
LIMIT 2;

SELECT max(age) FROM user;
SELECT count(age) FROM user
WHERE age = 21;

SELECT sum(followers) FROM user;

SELECT count(id) FROM user
GROUP BY followers > 200;

SELECT age, max(followers) FROM user
GROUP BY age
HAVING max(followers) > 200;


CREATE TABLE post(
	id INT PRIMARY KEY,
    content VARCHAR(100),
    user_id INT,
    FOREIGN KEY (user_id) REFERENCES user(id)
);

INSERT INTO post
VALUES
(101, "I am quality manager at berger paint.", 2),
(102, "I am full stack developer!", 1);

SELECT * FROM post;
