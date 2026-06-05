"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { nomad } from "@/lib/nomad"

export default function VerifyEmailPage() {
  const router = useRouter()
  const [user, setUser] = useState<{ email: string } | null>(null)
  const [resending, setResending] = useState(false)
  const [message, setMessage] = useState("")

  useEffect(() => {
    nomad.auth.getCurrentUser().then((u) => {
      if (!u) { router.push("/signin"); return }
      if (u.emailVerified) { router.push("/app"); return }
      setUser(u)
    })

    const interval = setInterval(async () => {
      const u = await nomad.auth.getCurrentUser()
      if (u?.emailVerified) {
        clearInterval(interval)
        router.push("/app")
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [router])

  async function handleResend() {
    if (!user) return
    setResending(true)
    try {
      await nomad.auth.resendVerificationEmail({ email: user.email })
      setMessage("Verification email sent. Check your inbox.")
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Failed to resend")
    } finally {
      setResending(false)
    }
  }

  if (!user) {
    return <div className="p-12 text-center text-zinc-500">Loading…</div>
  }

  return (
    <div className="mx-auto max-w-md p-12 text-center">
      <h1 className="text-2xl font-bold text-zinc-900">Verify your email</h1>
      <p className="mt-4 text-zinc-600">
        We sent a verification link to <strong>{user.email}</strong>.
        <br />
        Click the link in the email to access your account.
      </p>
      <button
        onClick={handleResend}
        disabled={resending}
        className="mt-6 rounded-lg bg-black px-6 py-3 font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
      >
        {resending ? "Sending…" : "Resend verification email"}
      </button>
      {message && <p className="mt-4 text-sm text-zinc-600">{message}</p>}
      <p className="mt-8 text-sm text-zinc-400">
        Wrong email?{" "}
        <a href="/signout" className="text-black underline">Sign out</a> and create a
        new account.
      </p>
    </div>
  )
}
