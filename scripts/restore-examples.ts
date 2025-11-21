#!/usr/bin/env node

/**
 * 제거된 *.example.tsx 파일들을 복원하는 스크립트
 *
 * 이 스크립트는 Git 히스토리에서 example 파일들을 복원합니다.
 * Git이 없는 경우 복원할 수 없습니다.
 *
 * 사용법:
 *   pnpm tsx scripts/restore-examples.ts
 *   또는
 *   node --loader tsx scripts/restore-examples.ts
 */

import { execSync } from "child_process";
import { existsSync } from "fs";
import { join } from "path";

async function restoreExamples() {
  const rootDir = process.cwd();
  console.log(`🔍 Checking Git repository in ${rootDir}...`);

  // Git 저장소 확인
  if (!existsSync(join(rootDir, ".git"))) {
    console.error(
      "❌ Error: Not a Git repository. Cannot restore examples without Git history."
    );
    process.exit(1);
  }

  try {
    // Git에서 .example.tsx 파일 찾기
    console.log("🔍 Searching for *.example.tsx files in Git history...");
    const gitFiles = execSync('git ls-files "**/*.example.tsx"', {
      cwd: rootDir,
      encoding: "utf-8",
    })
      .trim()
      .split("\n")
      .filter((line) => line.length > 0);

    if (gitFiles.length === 0) {
      console.log("✅ No example files found in Git history.");
      return;
    }

    console.log(`\n📋 Found ${gitFiles.length} example file(s) in Git:`);
    gitFiles.forEach((file) => {
      console.log(`   - ${file}`);
    });

    let restoredCount = 0;
    console.log(`\n📥 Restoring files...`);

    for (const file of gitFiles) {
      const fullPath = join(rootDir, file);

      if (!existsSync(fullPath)) {
        try {
          execSync(`git checkout HEAD -- "${file}"`, {
            cwd: rootDir,
            stdio: "inherit",
          });
          console.log(`   ✓ Restored: ${file}`);
          restoredCount++;
        } catch (error) {
          console.error(`   ✗ Failed to restore: ${file}`);
        }
      } else {
        console.log(`   ⊘ Already exists: ${file}`);
      }
    }

    if (restoredCount > 0) {
      console.log(
        `\n✅ Successfully restored ${restoredCount} example file(s).`
      );
    } else {
      console.log(`\n✅ All example files already exist.`);
    }
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

restoreExamples();
