import path from "path"
import { execa } from "execa"
import fs from "fs-extra"
import { describe, expect, it } from "vitest"

import { createFixtureTestDirectory } from "../utils/helpers"

describe("createFixtureTestDirectory", () => {
  it("should run the repo's pinned package manager in a copied fixture", async () => {
    const { packageManager } = await fs.readJson(
      path.join(__dirname, "../../../../package.json")
    )
    const fixturePath = await createFixtureTestDirectory("next-app")

    const packageJson = await fs.readJson(
      path.join(fixturePath, "package.json")
    )
    expect(packageJson.packageManager).toBe(packageManager)

    const { stdout } = await execa("pnpm", ["--version"], { cwd: fixturePath })
    expect(`pnpm@${stdout.trim()}`).toBe(packageManager)
  })
})
