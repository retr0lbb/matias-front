import type { Metadata } from "next";
import { type LegalBlock, LegalDocument } from "@/components/legal-document";

export const metadata: Metadata = {
  // The root layout's template turns this into "Termos de Uso | MATIAS".
  title: "Termos de Uso",
  description:
    "As regras para usar o MATIAS, assistente de inteligência artificial para professores da Matita.",
  alternates: { canonical: "/termos" },
};

const LAST_UPDATE = "[TODO: data de publicação]";

const sections: LegalBlock[] = [
  {
    type: "p",
    text: "[TODO: este texto é um rascunho. Peça revisão jurídica antes de publicar.]",
  },

  { type: "h2", text: "Sobre estes termos" },
  {
    type: "p",
    text: "Estes Termos de Uso são as regras para usar o MATIAS, um assistente de inteligência artificial para professores oferecido pela Matita Tecnologia Educacional [TODO: razão social completa], CNPJ [TODO: CNPJ].",
  },
  {
    type: "p",
    text: "Ao criar uma conta ou usar o MATIAS, você concorda com estes termos e com a nossa [Política de Privacidade](/privacidade), que explica como tratamos seus dados. Se não concordar, não use o MATIAS.",
  },

  { type: "h2", text: "Quem pode usar" },
  {
    type: "p",
    text: "O MATIAS é exclusivo para professores e profissionais da educação maiores de 18 anos. Ele não é destinado a alunos e não deve ser usado por menores de idade.",
  },
  {
    type: "p",
    text: "Se soubermos que uma conta pertence a um menor de 18 anos, ela será encerrada.",
  },

  { type: "h2", text: "Sua conta" },
  {
    type: "ul",
    items: [
      "informe dados verdadeiros ao criar a conta e mantenha-os atualizados;",
      "a conta é pessoal: não compartilhe seu acesso com outras pessoas;",
      "guarde sua senha com segurança. Você é responsável pelo que for feito com a sua conta;",
      "se suspeitar de acesso indevido, troque a senha e nos avise.",
    ],
  },

  { type: "h2", text: "O que o MATIAS oferece" },
  {
    type: "p",
    text: "O MATIAS ajuda a criar planos de aula, lições, rubricas, avaliações e outros materiais, a partir do que você pede e dos documentos que você envia. Com o Google Classroom conectado, ele mostra suas turmas e cria atividades como rascunho, para você revisar e publicar.",
  },
  {
    type: "p",
    text: "Há um plano gratuito, com limites de uso por semana, e planos pagos, com limites maiores e recursos extras, como as ferramentas do Google Classroom. Os limites e preços de cada plano estão na página de planos dentro do MATIAS.",
  },

  { type: "h2", text: "Planos, pagamento e cancelamento" },
  {
    type: "ul",
    items: [
      "os pagamentos são processados pelo Asaas, por Pix ou cartão de crédito. Os dados de cartão ficam só com o Asaas, nunca no MATIAS;",
      "a assinatura é renovada [TODO: confirmar se a renovação é automática e como funciona no Pix] ao fim de cada período (mensal ou anual), pelo preço vigente;",
      "você pode cancelar a assinatura a qualquer momento. O acesso ao plano pago continua até o fim do período já pago [TODO: confirmar];",
      "cancelar a assinatura não apaga sua conta nem seus dados: ela volta para o plano gratuito;",
      "se mudarmos o preço de um plano, avisaremos com antecedência, e o novo preço só vale a partir da renovação seguinte.",
    ],
  },
  {
    type: "p",
    text: "Pelo Código de Defesa do Consumidor (art. 49), você pode desistir da primeira contratação de um plano pago em até 7 dias, com reembolso integral. Para pedir, escreva para [TODO: e-mail de suporte].",
  },

  { type: "h2", text: "Uso aceitável" },
  { type: "p", text: "Ao usar o MATIAS, você não pode:" },
  {
    type: "ul",
    items: [
      "violar leis ou direitos de outras pessoas, inclusive direitos autorais;",
      "enviar conteúdo ilegal, discriminatório, que incite violência ou que exponha alguém;",
      "tentar acessar contas, dados ou sistemas que não são seus;",
      "usar robôs, scripts ou outros meios automáticos para acessar o MATIAS, ou tentar contornar os limites do seu plano;",
      "revender o acesso ou usar o MATIAS para criar um serviço concorrente.",
    ],
  },

  { type: "h2", text: "Seu conteúdo e os materiais gerados" },
  {
    type: "p",
    text: "Os documentos que você envia continuam sendo seus. Você só deve enviar materiais que tem o direito de usar.",
  },
  {
    type: "p",
    text: "Você nos autoriza a guardar e processar esse conteúdo apenas para fazer o MATIAS funcionar para você, como descrito na [Política de Privacidade](/privacidade). Não usamos suas conversas, documentos ou dados do Google Classroom para treinar modelos de inteligência artificial.",
  },
  {
    type: "p",
    text: "Os materiais gerados pelo MATIAS a seu pedido são seus para usar, adaptar e compartilhar com seus alunos.",
  },
  {
    type: "p",
    text: "O nome MATIAS, a marca, o código e o design do serviço pertencem à Matita Tecnologia Educacional.",
  },

  { type: "h2", text: "Inteligência artificial" },
  {
    type: "p",
    text: "As respostas e os materiais do MATIAS são gerados por inteligência artificial e podem conter erros, informações desatualizadas ou inadequadas para a sua turma. Revise todo material antes de usar com seus alunos. A decisão pedagógica e o conteúdo que você publica são de sua responsabilidade.",
  },

  { type: "h2", text: "Google Classroom e outros serviços" },
  {
    type: "p",
    text: "A integração com o Google Classroom é opcional e depende da sua autorização na tela de consentimento do Google. Você pode desconectar a qualquer momento nas configurações do MATIAS ou em [myaccount.google.com/permissions](https://myaccount.google.com/permissions).",
  },
  {
    type: "p",
    text: "O uso do Google Classroom e do Google Drive também segue os termos do Google. Não somos responsáveis por falhas ou mudanças nesses serviços.",
  },

  { type: "h2", text: "Dados de alunos" },
  {
    type: "p",
    text: "O MATIAS não pede dados de alunos. Se você colar nomes ou informações de alunos numa conversa, faça isso só quando for necessário e de acordo com as regras da sua escola. Não inclua dados sensíveis de alunos, como informações de saúde ou laudos.",
  },

  { type: "h2", text: "Disponibilidade e mudanças no serviço" },
  {
    type: "p",
    text: "Trabalhamos para manter o MATIAS no ar, mas ele pode ficar indisponível por manutenção, falhas técnicas ou problemas em fornecedores. Podemos mudar, adicionar ou remover recursos. Se uma mudança tirar algo importante de um plano pago, avisaremos antes.",
  },

  { type: "h2", text: "Responsabilidade" },
  {
    type: "p",
    text: "Na medida permitida pela lei, a Matita Tecnologia Educacional não responde por danos causados pelo uso de materiais gerados pelo MATIAS sem revisão, por conteúdo que você enviou ou por falhas de serviços de terceiros. Nada nestes termos limita os seus direitos como consumidor.",
  },

  { type: "h2", text: "Suspensão e encerramento" },
  {
    type: "p",
    text: "Você pode excluir sua conta a qualquer momento. O que acontece com os seus dados está explicado na [Política de Privacidade](/privacidade).",
  },
  {
    type: "p",
    text: "Podemos suspender ou encerrar uma conta que viole estes termos ou a lei. Quando possível, avisaremos antes e explicaremos o motivo.",
  },

  { type: "h2", text: "Mudanças nestes termos" },
  {
    type: "p",
    text: "Se estes termos mudarem de forma relevante, avisaremos por e-mail e dentro do MATIAS antes de a mudança valer. A data no topo indica a última atualização. Se continuar usando o MATIAS depois disso, você concorda com os novos termos.",
  },

  { type: "h2", text: "Lei aplicável e contato" },
  {
    type: "p",
    text: "Estes termos seguem as leis do Brasil. Qualquer disputa pode ser levada ao foro do seu domicílio, como garante o Código de Defesa do Consumidor.",
  },
  {
    type: "p",
    text: "Dúvidas sobre estes termos: escreva para [TODO: e-mail de suporte].",
  },
];

export default function TermsOfUsePage() {
  return (
    <LegalDocument
      title="Termos de Uso do MATIAS"
      lastUpdate={LAST_UPDATE}
      blocks={sections}
    />
  );
}
