const Database = require('better-sqlite3');
const db = new Database('database.sqlite');

db.exec(`
  CREATE TABLE IF NOT EXISTS cards (
    id TEXT PRIMARY KEY,
    sender_name TEXT,
    recipient_name TEXT,
    amount INTEGER,
    ureel_id TEXT,
    status TEXT DEFAULT 'created',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS ureel (
    id TEXT PRIMARY KEY,
    title_ru TEXT,
    text_ru TEXT,
    text_buryat TEXT
  );
`);

db.exec('DELETE FROM ureel');

const insert = db.prepare('INSERT INTO ureel (id, title_ru, text_ru, text_buryat) VALUES (?, ?, ?, ?)');
insert.run('1', 'С Белым месяцем!', 'С Белым месяцем, светлым и чистым! Мира вам и благополучия!', 'Сагаан hараар, сарюун сэбэрээр! Амар мэндэ, амгалан байгты!');
insert.run('2', 'Долгих лет и счастья', 'Желаю вам долгих лет и счастья, чтобы год за годом жизнь ваша была благополучной, путь — легким, а дела — успешными.', 'Наhан дээрээ наhа нэмэжэ байхадаа...');
insert.run('3', 'Красивые слова благопожеланий', 'Пусть всё начатое завершится, силы приумножатся, дети растут, а родители будут живы-здоровы.', 'Шэнэ жэлээ угтан байжа...');
insert.run('4', 'Слава и благополучие', 'Почитая седины родителей, встречая утреннее солнце, пусть будем счастливы в веках!', 'Алдар сэнхир хадагаа барижа...');

console.log('База данных создана, үреэл загружены!');