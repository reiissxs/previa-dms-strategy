import Link from "next/link";
import { Symbol } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-grafite px-6 text-center text-white">
      <div>
        <Symbol tone="light" className="mx-auto h-14 w-auto" />
        <h1 className="headline mt-10 text-5xl">Página não encontrada.</h1>
        <p className="mt-4 text-white/55">O endereço acessado não existe ou foi movido.</p>
        <Link href="/" className="btn btn-primary btn-on-dark mt-10">Voltar ao início</Link>
      </div>
    </main>
  );
}
