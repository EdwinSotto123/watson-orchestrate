/**
 * Content Validation Script for AgriPool Landing Page
 * Task 12.2 - Content Validation
 * 
 * This script validates that all required content is present in the Landing page
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read the Landing.tsx file
const landingPath = path.join(__dirname, '../src/pages/Landing.tsx');
const landingContent = fs.readFileSync(landingPath, 'utf-8');

// Validation results
const results = {
  passed: [],
  failed: [],
  warnings: []
};

// Helper function to check if content exists
function checkContent(description, searchTerm, isRegex = false) {
  const found = isRegex 
    ? new RegExp(searchTerm, 'i').test(landingContent)
    : landingContent.includes(searchTerm);
  
  if (found) {
    results.passed.push(`✅ ${description}`);
  } else {
    results.failed.push(`❌ ${description} - Expected: "${searchTerm}"`);
  }
  return found;
}

console.log('🔍 AgriPool Landing Page Content Validation\n');
console.log('=' .repeat(60));

// Statistics Validation
console.log('\n📊 Statistics Validation:');
checkContent('Farmers count', '1,200+');
checkContent('Savings amount', 'S/450K');
checkContent('Average savings percentage', '35%');
checkContent('Total farmers badge', '1.8M Agricultores');
checkContent('Minorista price', 'S/280');
checkContent('Mayorista price', 'S/180');
checkContent('Savings badge', '-35% ahorro');
checkContent('Seasonal savings', 'S/1,000');

// Agricultural Terminology
console.log('\n🌾 Agricultural Terminology:');
checkContent('AgriPool branding', 'AgriPool');
checkContent('Tagline', 'Del campo a la feria');
checkContent('Headline', 'Uniendo fuerzas, cosechando ahorros');
checkContent('AgriTech badge', 'AgriTech para el Perú');
checkContent('Small Andean farmers', 'pequeños agricultores andinos');
checkContent('Agricultural inputs', 'insumos agrícolas');
checkContent('Fertilizers', 'fertilizantes');
checkContent('Farm (chacra)', 'chacra');
checkContent('Hectares', 'hectáreas');
checkContent('Planting season', 'temporada de siembra');
checkContent('Harvest', 'cosecha');
checkContent('Certified seeds', 'semillas certificadas');

// Character Names
console.log('\n👨‍🌾 Character Names:');
checkContent('Don José Quispe', 'Don José Quispe');
checkContent('Doña María Huamán', 'Doña María Huamán');
checkContent('Roberto Ccahuana', 'Roberto Ccahuana');
checkContent('Junín location', 'Junín');
checkContent('Ayacucho location', 'Ayacucho');
checkContent('Cusco location', 'Cusco');

// CTAs
console.log('\n🎯 Call-to-Actions:');
checkContent('Primary CTA', 'Comenzar a Ahorrar');
checkContent('Secondary CTA', 'Ver Compras Activas');

// Icons
console.log('\n🎨 Agricultural Icons:');
checkContent('Sprout icon import', 'Sprout');
checkContent('Wheat icon import', 'Wheat');
checkContent('Tractor icon import', 'Tractor');
checkContent('Leaf icon import', 'Leaf');
checkContent('Mountain icon import', 'Mountain');

// Timeline
console.log('\n⏱️ Timeline Content:');
checkContent('12-day process', '12 días');
checkContent('Crear Solicitud step', 'Crear Solicitud');
checkContent('Sumar Comunidad step', 'Sumar Comunidad');
checkContent('IA Negocia step', 'IA Negocia');
checkContent('Votación DAO step', 'Votación DAO');
checkContent('Entrega Regional step', 'Entrega Regional');
checkContent('Retiro con QR step', 'Retiro con QR');
checkContent('Plaza Huancayo', 'Plaza Huancayo');

// Technology Section
console.log('\n🤖 Technology Section:');
checkContent('4 AI Agents', '4 Agentes de IA');
checkContent('Smart Contracts', 'Smart Contracts');
checkContent('DAO Governance', 'Gobernanza DAO');
checkContent('Total Security', 'Seguridad Total');
checkContent('Polygon blockchain', 'Polygon');

// Color Palette
console.log('\n🎨 Color Palette:');
checkContent('Emerald gradient', 'from-emerald-600');
checkContent('Green gradient', 'via-green-700');
checkContent('Teal gradient', 'to-teal-800');
checkContent('Amber accent', 'from-amber-500');

// Print Results
console.log('\n' + '='.repeat(60));
console.log('\n📈 VALIDATION SUMMARY:\n');
console.log(`✅ Passed: ${results.passed.length}`);
console.log(`❌ Failed: ${results.failed.length}`);
console.log(`⚠️  Warnings: ${results.warnings.length}`);

if (results.failed.length > 0) {
  console.log('\n❌ FAILED CHECKS:');
  results.failed.forEach(fail => console.log(`  ${fail}`));
}

if (results.warnings.length > 0) {
  console.log('\n⚠️  WARNINGS:');
  results.warnings.forEach(warn => console.log(`  ${warn}`));
}

console.log('\n' + '='.repeat(60));

// Exit with appropriate code
if (results.failed.length > 0) {
  console.log('\n❌ Validation FAILED - Please fix the issues above\n');
  process.exit(1);
} else {
  console.log('\n✅ All validations PASSED - Content is correct!\n');
  process.exit(0);
}
