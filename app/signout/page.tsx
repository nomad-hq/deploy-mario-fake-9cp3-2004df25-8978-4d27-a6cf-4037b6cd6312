"use client"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { nomad } from "@/lib/nomad"

export default function SignOutPage() {
  const router = useRouter()

  useEffect(() => {
    nomad.auth.signOut().finally(() => {
      document.cookie = "nomad_token=; path=/; max-age=0"
      router.push("/")
    })
  }, [router])

  return <div className="p-12 text-center text-zinc-500">Signing out…</div>
}
