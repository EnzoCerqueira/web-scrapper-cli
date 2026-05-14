#!/usr/bin/env node

const cheerio = require("cheerio");

const url = process.argv[2];
const selector = process.argv[3];

if (!url || !selector) {
  console.error("❌ Erro: Faltam argumentos!");
  console.log("Uso correto: meuscraper <URL> <seletor-css>");
  console.log("Exemplo: meuscraper https://example.com h1");
  process.exit(1);
}

async function scrape() {
  try {
    console.log(`🔍 Scraping ${url} usando o seletor "${selector}"...`);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(
        `Erro ao acessar a URL: ${response.status} ${response.statusText}`,
      );
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    const elements = $(selector);

    if (elements.length === 0) {
      console.log(
        `⚠️  Nenhum elemento encontrado com o seletor fornecido. ${selector}`,
      );
      return;
    }

    console.log(
      `✅ Página carregada com sucesso! Encontrados ${elements.length} elementos.`,
    );
    console.log("==========================================");

    elements.each((index, element) => {
      const text = $(element).attr("title");
      // const bookLink = $(element).attr("href");

      console.log(`Elemento ${index + 1}. Texto: ${text}`);
    });

    console.log("==========================================");
  } catch (error) {
    console.error(`❌ Ocorreu um erro: ${error.message}`);
  }
}

scrape();
