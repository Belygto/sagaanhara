import Database from 'better-sqlite3';
import path from 'path';

// Локально (development) — база в корне проекта. На Layero (production) — в /tmp
const dbPath = process.env.NODE_ENV === 'production' 
  ? '/tmp/database.sqlite' 
  : path.join(process.cwd(), 'database.sqlite');

let db: any = null;

export function getDb() {
  if (!db) {
    db = new Database(dbPath);
    
    // Создаём таблицы
    db.exec(`
      CREATE TABLE IF NOT EXISTS cards (
        id TEXT PRIMARY KEY,
        sender_name TEXT,
        recipient_name TEXT,
        amount INTEGER,
        ureel_id TEXT,
        template TEXT DEFAULT 'white',
        custom_text TEXT,
        template_price INTEGER DEFAULT 0,
        status TEXT DEFAULT 'created',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS ureel (
        id TEXT PRIMARY KEY,
        title_ru TEXT,
        text_ru TEXT,
        text_buryat TEXT,
        occasion TEXT DEFAULT 'sagaalgan'
      );
    `);

    // Если үреэл нет — добавляем
    const count = db.prepare('SELECT COUNT(*) as c FROM ureel').get() as { c: number };
    if (count.c === 0) {
      const insert = db.prepare('INSERT INTO ureel (id, title_ru, text_ru, text_buryat, occasion) VALUES (?, ?, ?, ?, ?)');
      
      // Сагаалган
      insert.run('1', 'С Белым месяцем!', 'С Белым месяцем, светлым и чистым! Мира вам и благополучия!', 'Сагаан hараар, сарюун сэбэрээр! Амар мэндэ, амгалан байгты!', 'sagaalgan');
      insert.run('2', 'Долгих лет и счастья', 'Желаю вам долгих лет и счастья, чтобы год за годом жизнь ваша была благополучной, путь — легким, а дела — успешными.', 'Наhан дээрээ наhа нэмэжэ байхадаа...', 'sagaalgan');
      
      // День рождения
      insert.run('3', 'С днём рождения!', 'С днём рождения! Желаю крепкого здоровья, счастья и исполнения всех желаний!', 'Түрэhэн үдэрөөр! Элүүр энхэ, жаргалтай байгты!', 'birthday');
      
      // Юбилей
      insert.run('4', 'С юбилеем!', 'С юбилеем! Желаю долгих лет жизни, благополучия и радости каждый день!', 'Ойн баяраар! Ута наhатай, удаан жаргалтай байгты!', 'anniversary');
    }
  }
  return db;
}