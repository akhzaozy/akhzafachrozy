import { NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

const DATA_FILE = path.join(process.cwd(), "data", "portfolio.js")

function readData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, "utf-8")
      const jsonStr = content.replace(/^\s*module\.exports\s*=\s*/, "").trim().replace(/;*$/, "")
      return JSON.parse(jsonStr)
    }
  } catch (e) {
    console.error("Failed to read portfolio.js:", e)
  }
  try {
    const fallbackPath = DATA_FILE.replace(".js", ".json")
    if (fs.existsSync(fallbackPath)) {
      return JSON.parse(fs.readFileSync(fallbackPath, "utf-8"))
    }
  } catch {}
  return null
}

function writeData(data: unknown) {
  const dir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  // Write as CommonJS module
  const content = `module.exports = ${JSON.stringify(data, null, 2)}\n`
  fs.writeFileSync(DATA_FILE, content, "utf-8")
}

export async function GET() {
  const data = readData()
  if (!data) return NextResponse.json({ error: "Data not found" }, { status: 404 })
  return NextResponse.json(data)
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    writeData(body)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: "Save failed" }, { status: 500 })
  }
}
