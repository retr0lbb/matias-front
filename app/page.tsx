import {
  ClipboardCheck,
  FileText,
  type LucideIcon,
  NotebookPen,
  School,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { SignedInRedirect } from "@/components/signed-in-redirect";
import { Button } from "@/components/ui/button";

const LEAD =
  "Assistente de inteligência artificial para professores, da Matita.";

export const metadata: Metadata = {
  title: { absolute: "MATIAS | Assistente de IA para professores" },
  description: LEAD,
  alternates: { canonical: "/" },
};

const features: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: NotebookPen,
    title: "Planos de aula e lições:",
    text: "descreva a turma e o conteúdo, e o MATIAS monta um plano pronto para revisar.",
  },
  {
    icon: ClipboardCheck,
    title: "Rubricas e avaliações:",
    text: "gere critérios de avaliação e provas alinhados ao que você ensina.",
  },
  {
    icon: FileText,
    title: "Seus materiais como base:",
    text: "envie seus PDFs e documentos, e o MATIAS usa esse conteúdo nas respostas.",
  },
  {
    icon: School,
    title: "Integração com o Google Classroom:",
    text: "veja suas turmas e envie atividades para o Classroom como rascunho, para revisar e publicar quando quiser.",
  },
];

const googleScopes = [
  "ler as suas turmas e o nome dos alunos (nunca o e-mail dos alunos);",
  "criar atividades como rascunho nas suas turmas, a seu pedido;",
  "criar arquivos no seu Google Drive, como o PDF de uma avaliação. O MATIAS só acessa os arquivos que ele mesmo criou.",
];

/** Highlights a placeholder that must be filled before publishing. */
function Todo({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded-sm bg-yellow-200 px-1 text-[#1c1a17] dark:bg-yellow-300">
      {children}
    </mark>
  );
}

function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={`font-brand font-black italic tracking-[-0.03em] ${className ?? ""}`}
    >
      MAT<span className="text-brand">IA</span>S
    </span>
  );
}

const linkClass =
  "rounded-sm underline underline-offset-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** Heading on the left, content on the right (stacked on mobile). */
function Section({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={className}>
      <div className="mx-auto grid w-full max-w-5xl gap-x-12 gap-y-5 px-5 py-14 sm:px-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:py-20">
        <h2 className="font-serif text-3xl font-medium leading-tight tracking-[-0.015em] md:text-[34px]">
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export default function LandingPage() {
  return (
    <div className="flex flex-1 flex-col bg-background text-base leading-7">
      <SignedInRedirect />

      <main className="flex-1">
        <section className="mx-auto w-full max-w-5xl px-5 pt-16 pb-16 sm:px-8 md:pt-28 md:pb-24">
          <h1 className="text-[clamp(4.5rem,19vw,10.5rem)] leading-[0.85]">
            <Wordmark />
          </h1>
          <p className="mt-6 max-w-2xl font-serif text-2xl italic leading-snug text-ink-2 sm:text-[28px]">
            {LEAD}
          </p>
          <p className="mt-5 max-w-xl text-lg leading-8">
            Crie planos de aula, lições, rubricas e avaliações em minutos, a
            partir dos seus próprios materiais.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              nativeButton={false}
              render={<Link href="/register" />}
              className="h-11 px-6 text-[15px]"
            >
              Começar agora
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/login" />}
              className="h-11 bg-card px-6 text-[15px]"
            >
              Entrar
            </Button>
          </div>
        </section>

        <Section title="O que o MATIAS faz" className="border-t">
          <ul className="flex flex-col">
            {features.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                className={`flex gap-4 border-b py-4.5 ${i === 0 ? "border-t md:border-t-0 md:pt-1" : ""}`}
              >
                <Icon className="mt-1 size-5 shrink-0 text-ink-2" aria-hidden />
                <p>
                  <strong className="font-semibold">{title}</strong> {text}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          title="Como o MATIAS usa a sua conta Google"
          className="bg-muted"
        >
          <div className="flex flex-col gap-4">
            <p>O login com Google usa só seu nome, e-mail e foto de perfil.</p>
            <p>
              Se você conectar o Google Classroom, o MATIAS pede permissão para:
            </p>
            <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-ink-3">
              {googleScopes.map((scope) => (
                <li key={scope}>{scope}</li>
              ))}
            </ul>
            <p className="mt-2 border-l-2 border-brand pl-4">
              Não vendemos seus dados e não os usamos para treinar modelos de
              IA. Saiba mais na nossa{" "}
              <Link href="/privacidade" className={`text-brand ${linkClass}`}>
                Política de Privacidade
              </Link>
              .
            </p>
          </div>
        </Section>

        <Section title="Para quem é">
          <p className="font-serif text-2xl leading-snug">
            O MATIAS é exclusivo para professores e profissionais da educação
            maiores de 18 anos.
          </p>
        </Section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-5 py-10 text-sm text-ink-2 sm:px-8">
          <Wordmark className="text-2xl text-foreground" />
          <p>
            Matita Tecnologia Educacional · CNPJ <Todo>[TODO: CNPJ]</Todo>
          </p>
          <nav aria-label="Rodapé">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <li>
                <Link href="/privacidade" className={linkClass}>
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link href="/termos" className={linkClass}>
                  Termos de Uso
                </Link>
              </li>
              <li>
                Contato: <Todo>[TODO: e-mail de suporte]</Todo>
              </li>
            </ul>
          </nav>
          <p className="text-ink-3">© 2026 Matita Tecnologia Educacional</p>
        </div>
      </footer>
    </div>
  );
}
