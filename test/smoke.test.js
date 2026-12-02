// smoke.test.js — CI 基线测试（真实断言：仓库契约文件存在且有效）。
// 覆盖面：`node --test test/` 将自动纳入本目录全部 *.test.js（含后续 semver-lite.test.js）。
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();

test("README.md 存在且为有效非空文档", () => {
  const p = join(root, "README.md");
  assert.ok(existsSync(p), "README.md 必须存在");
  const text = readFileSync(p, "utf8");
  assert.ok(text.trim().length > 0, "README.md 不得为空");
});

test("README.md 声明仓库身份（agent-sandbox）", () => {
  const text = readFileSync(join(root, "README.md"), "utf8");
  assert.match(text, /agent-sandbox/, "README 必须包含仓库标识 agent-sandbox");
});

test("测试基线自身可执行（node:test 断言真实生效）", () => {
  assert.equal(1 + 1, 2);
  assert.throws(() => { throw new Error("failing assertion must fail the check"); }, /failing assertion/);
});
