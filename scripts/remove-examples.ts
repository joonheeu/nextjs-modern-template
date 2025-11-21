#!/usr/bin/env node

/**
 * 모든 *.example.tsx 파일을 제거하는 스크립트
 * 
 * 사용법:
 *   pnpm tsx scripts/remove-examples.ts
 *   또는
 *   node --loader tsx scripts/remove-examples.ts
 */

import { readdir, stat, unlink } from "fs/promises";
import { join } from "path";

async function findExampleFiles(dir: string): Promise<string[]> {
  const files: string[] = [];
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = join(dir, entry.name);

    if (entry.isDirectory()) {
      // node_modules, .next 등은 제외
      if (
        entry.name === "node_modules" ||
        entry.name === ".next" ||
        entry.name === ".git" ||
        entry.name.startsWith(".")
      ) {
        continue;
      }
      const subFiles = await findExampleFiles(fullPath);
      files.push(...subFiles);
    } else if (entry.isFile() && entry.name.endsWith(".example.tsx")) {
      files.push(fullPath);
    }
  }

  return files;
}

async function removeExamples() {
  const rootDir = process.cwd();
  console.log(`🔍 Searching for *.example.tsx files in ${rootDir}...`);

  try {
    const exampleFiles = await findExampleFiles(rootDir);
    
    if (exampleFiles.length === 0) {
      console.log("✅ No example files found.");
      return;
    }

    console.log(`\n📋 Found ${exampleFiles.length} example file(s):`);
    exampleFiles.forEach((file) => {
      console.log(`   - ${file}`);
    });

    console.log(`\n🗑️  Removing ${exampleFiles.length} file(s)...`);
    
    for (const file of exampleFiles) {
      await unlink(file);
      console.log(`   ✓ Removed: ${file}`);
    }

    console.log(`\n✅ Successfully removed ${exampleFiles.length} example file(s).`);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

removeExamples();

