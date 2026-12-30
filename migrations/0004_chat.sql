-- დღიური მრიცხველი, რომ AI უფასო ლიმიტს არ გასცდეს. თვითონ საუბარი სერვერზე არ ინახება
CREATE TABLE chat (code TEXT NOT NULL, day TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (code, day));
