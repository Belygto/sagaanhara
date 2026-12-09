import Database from 'better-sqlite3';

// Используем /tmp — там всегда есть права на запись в контейнерах Layero
const dbPath = process.env.DATABASE_PATH || '/tmp/database.sqlite';

let db: any = null;

export function getDb() {
  if (!db) {
    db = new Database(dbPath);
    
    // Создаём таблицы, если их нет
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

    // Если үреэл нет — добавляем
    const count = db.prepare('SELECT COUNT(*) as c FROM ureel').get() as { c: number };
    if (count.c === 0) {
      const insert = db.prepare('INSERT INTO ureel (id, title_ru, text_ru, text_buryat) VALUES (?, ?, ?, ?)');
      insert.run('1', 'С Белым месяцем!', 'С Белым месяцем, светлым и чистым! Мира вам и благополучия!', 'Сагаан hараар, сарюун сэбэрээр! Амар мэндэ, амгалан байгты!');
      insert.run('2', 'Долгих лет и счастья', 'Желаю вам долгих лет и счастья, чтобы год за годом жизнь ваша была благополучной, путь — легким, а дела — успешными.', 'Наhан дээрээ наhа нэмэжэ байхадаа...');
      insert.run('3', 'Красивые слова благопожеланий', 'Пусть всё начатое завершится, силы приумножатся, дети растут, а родители будут живы-здоровы.', 'Шэнэ жэлээ угтан байжа...');
      insert.run('4', 'Слава и благополучие', 'Почитая седины родителей, встречая утреннее солнце, пусть будем счастливы в веках!', 'Алдар сэнхир хадагаа барижа...');
    }
  }
  return db;
}