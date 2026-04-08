import { parse } from "csv-parse";
import { createReadStream } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const CSV_PATH = resolve(__dirname, "..", "tasks.csv");

async function importCSV() {
  const parser = createReadStream(CSV_PATH).pipe(
    parse({
      delimiter: ",",
      skipEmptyLines: true,
      fromLine: 2, // pula o cabeçalho
    }),
  );

  let imported = 0;
  let errors = 0;

  console.log("📂 Iniciando importação do CSV...\n");

  for await (const [title, description] of parser) {
    try {
      const response = await fetch("http://localhost:3333/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });

      if (response.ok) {
        const task = await response.json();
        console.log(`Tarefa criada: "${task.title}" (id: ${task.id})`);
        imported++;
      } else {
        const error = await response.json();
        console.error(`Erro ao criar "${title}":`, error.message);
        errors++;
      }
    } catch (err) {
      console.error(`Falha na requisição para "${title}":`, err.message);
      errors++;
    }
  }

  console.log(`\nImportação finalizada: ${imported} criadas, ${errors} erros.`);
}

importCSV();
