import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { uploadToCloudinary } from "@/lib/cloudinary"

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorised" }, { status: 401 })
  const formData = await req.formData()
  const file = formData.get("file") as File | null
  if (!file) return NextResponse.json({ error: "No file provided." }, { status: 400 })
  const buffer = Buffer.from(await file.arrayBuffer())
  const url = await uploadToCloudinary(buffer, "propvault/expenses")
  return NextResponse.json({ url })
}
