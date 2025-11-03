#!/usr/bin/env node

/**
 * Script de Validación de Rebranding AgriPool
 * 
 * Este script busca referencias residuales a la marca anterior "Colectiva"
 * y terminología que debería haber sido actualizada a AgriPool.
 */

const fs = require('fs');
const path = require('path');

// Colores para la consola
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
};

// Términos a buscar (marca anterior)
const oldTerms = [
  { term: 'Colectiva', context: 'Marca anterior' },
  { term: 'colectiva', context: 'Marca anterior (lowercase)' },
  { term: 'COLECTIVA', context: 'Marca anterior (uppercase)' },
  { term: 'bodeguero', context: 'Usuario anterior' },
  { term: 'bodeguera', context: 'Usuario anterior' },
  { term: 'Bodeguero', context: 'Usuario anterior' },
  { term: 'comerciante', context: 'Usuario anterior' },
  { term: 'Comerciante', context: 'Usuario anterior' },
];

// Términos esperados (marca nueva)
const newTerms = [
  'AgriPool',
  'agripool',
  'agricultor',
  'agricultora',
  'productor',
  'chacra',
  'fertilizante',
  'semilla',
  'insumo',
];

// Directorios a excluir
const excludeDirs = [
  'node_modules',
  '.git',
  'dist',
  '.kiro',
  '.vscode',
];

// Extensiones de archivo a revisar
const includeExtensions = [
  '.tsx',
  '.ts',
  '.jsx',
  '.js',
  '.html',
  '.md',
  '.json',
  '.css',
];

let totalIssues = 0;
let filesScanned = 0;

/**
 * Verifica si un directorio debe ser excluido
 */
function shouldExcludeDir(dirPath) {
  return excludeDirs.some(excluded => dirPath.includes(excluded));
}

/**
 * Verifica si un archivo debe ser incluido
 */
function shouldIncludeFile(filePath) {
  return includeExtensions.some(ext => filePath.endsWith(ext));
}

/**
 * Busca términos en un archivo
 */
function searchInFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split('\n');
    const issues = [];

    oldTerms.forEach(({ term, context }) => {
      lines.forEach((line, index) => {
        if (line.includes(term)) {
          issues.push({
            term,
            context,
            line: index + 1,
            content: line.trim(),
          });
        }
      });
    });

    return issues;
  } catch (error) {
    console.error(`${colors.red}Error leyendo archivo ${filePath}:${colors.reset}`, error.message);
    return [];
  }
}

/**
 * Escanea un directorio recursivamente
 */
function scanDirectory(dirPath) {
  try {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });

    entries.forEach(entry => {
      const fullPath = path.join(dirPath, entry.name);

      if (entry.isDirectory()) {
        if (!shouldExcludeDir(fullPath)) {
          scanDirectory(fullPath);
        }
      } else if (entry.isFile() && shouldIncludeFile(fullPath)) {
        filesScanned++;
        const issues = searchInFile(fullPath);

        if (issues.length > 0) {
          console.log(`\n${colors.yellow}📄 ${fullPath}${colors.reset}`);
          issues.forEach(issue => {
            totalIssues++;
            console.log(`  ${colors.red}✗${colors.reset} Línea ${issue.line}: "${colors.magenta}${issue.term}${colors.reset}" (${issue.context})`);
            console.log(`    ${colors.blue}→${colors.reset} ${issue.content.substring(0, 100)}${issue.content.length > 100 ? '...' : ''}`);
          });
        }
      }
    });
  } catch (error) {
    console.error(`${colors.red}Error escaneando directorio ${dirPath}:${colors.reset}`, error.message);
  }
}

/**
 * Verifica que existan términos nuevos en archivos clave
 */
function verifyNewTerms() {
  console.log(`\n${colors.blue}═══════════════════════════════════════════════════════${colors.reset}`);
  console.log(`${colors.blue}Verificando presencia de términos nuevos (AgriPool)...${colors.reset}`);
  console.log(`${colors.blue}═══════════════════════════════════════════════════════${colors.reset}`);

  const keyFiles = [
    'index.html',
    'README.md',
    'src/pages/Landing.tsx',
    'package.json',
  ];

  let allGood = true;

  keyFiles.forEach(file => {
    if (fs.existsSync(file)) {
      const content = fs.readFileSync(file, 'utf8');
      const found = newTerms.filter(term => content.includes(term));

      if (found.length > 0) {
        console.log(`${colors.green}✓${colors.reset} ${file}: Encontrados ${found.length} términos nuevos`);
      } else {
        console.log(`${colors.red}✗${colors.reset} ${file}: No se encontraron términos de AgriPool`);
        allGood = false;
      }
    } else {
      console.log(`${colors.yellow}⚠${colors.reset} ${file}: Archivo no encontrado`);
    }
  });

  return allGood;
}

/**
 * Función principal
 */
function main() {
  console.log(`${colors.green}═══════════════════════════════════════════════════════${colors.reset}`);
  console.log(`${colors.green}🌾 Validación de Rebranding: Colectiva → AgriPool${colors.reset}`);
  console.log(`${colors.green}═══════════════════════════════════════════════════════${colors.reset}`);

  console.log(`\n${colors.blue}Buscando referencias a marca anterior...${colors.reset}\n`);

  const startTime = Date.now();
  scanDirectory('.');
  const endTime = Date.now();

  console.log(`\n${colors.green}═══════════════════════════════════════════════════════${colors.reset}`);
  console.log(`${colors.green}Resumen de Escaneo${colors.reset}`);
  console.log(`${colors.green}═══════════════════════════════════════════════════════${colors.reset}`);
  console.log(`Archivos escaneados: ${filesScanned}`);
  console.log(`Tiempo: ${((endTime - startTime) / 1000).toFixed(2)}s`);

  if (totalIssues === 0) {
    console.log(`\n${colors.green}✓ ¡Excelente! No se encontraron referencias a la marca anterior.${colors.reset}`);
  } else {
    console.log(`\n${colors.red}✗ Se encontraron ${totalIssues} referencias que deben actualizarse.${colors.reset}`);
  }

  // Verificar términos nuevos
  const hasNewTerms = verifyNewTerms();

  console.log(`\n${colors.green}═══════════════════════════════════════════════════════${colors.reset}`);
  console.log(`${colors.green}Resultado Final${colors.reset}`);
  console.log(`${colors.green}═══════════════════════════════════════════════════════${colors.reset}`);

  if (totalIssues === 0 && hasNewTerms) {
    console.log(`${colors.green}✓ ¡Rebranding completado exitosamente! 🎉${colors.reset}\n`);
    process.exit(0);
  } else if (totalIssues > 0) {
    console.log(`${colors.yellow}⚠ Aún hay ${totalIssues} referencias por actualizar.${colors.reset}\n`);
    process.exit(1);
  } else {
    console.log(`${colors.yellow}⚠ Faltan términos de AgriPool en archivos clave.${colors.reset}\n`);
    process.exit(1);
  }
}

// Ejecutar
main();
