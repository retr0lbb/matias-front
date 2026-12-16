import type { Metadata } from "next";
import { type LegalBlock, LegalDocument } from "@/components/legal-document";

export const metadata: Metadata = {
  // The root layout's template turns this into "Política de Privacidade | MATIAS".
  title: "Política de Privacidade",
  description:
    "Como o MATIAS coleta, usa e protege os seus dados pessoais, em conformidade com a LGPD.",
  alternates: { canonical: "/privacidade" },
};

const LAST_UPDATE = "16/12/2026 - 11:20";

const sections: LegalBlock[] = [
  { type: "h2", text: "Quem somos" },
  {
    type: "p",
    text: "O MATIAS é um assistente de inteligência artificial para professores, oferecido pela Matita Tecnologia Educacional, que é a controladora dos seus dados pessoais.",
  },
  {
    type: "ul",
    items: [
      "Razão social: Matita Tecnologia Educacional Ltda.",
      "CNPJ: 30.925.075/0001-44",
      "Endereço: Rua Capané, 69, compl. Edif. 5321/92, Granja Carolina, Cotia/SP, CEP 06700-180",
      "Encarregado de proteção de dados (DPO): Henrique Barbosa Sampaio",
      "E-mail para assuntos de privacidade: [elifas@matita.com.br](mailto:elifas@matita.com.br)",
    ],
  },

  { type: "h2", text: "Dados que coletamos" },
  {
    type: "p",
    text: "Coletamos só o necessário para o MATIAS funcionar. Não pedimos dados de alunos: o MATIAS é uma ferramenta para professores.",
  },
  {
    type: "table",
    head: ["Categoria", "O que é", "De onde vem"],
    rows: [
      ["Cadastro", "Nome completo, e-mail e senha", "Você, ao criar a conta"],
      [
        "Conversas e arquivos",
        "Mensagens do chat, documentos enviados (como PDFs) e materiais gerados. Inclui o que você decide contar na conversa, como nome da escola e série",
        "Você, ao usar o MATIAS",
      ],
      [
        "Google Classroom",
        "Turmas, lista de alunos e atividades",
        "Google, com a sua autorização (veja a seção seguinte)",
      ],
      [
        "Assinatura",
        "Plano, status da assinatura e dos pagamentos. Os dados de cartão ficam só com o Asaas, nunca no MATIAS",
        "Asaas",
      ],
      [
        "Registros de acesso",
        "Endereço IP, data e hora de acesso",
        "Gerados automaticamente, como exige o Marco Civil da Internet",
      ],
    ],
  },

  { type: "h2", text: "Dados do Google (login e Google Classroom)" },
  {
    type: "p",
    text: "Ao conectar sua conta Google, o MATIAS acessa apenas o que você autoriza na tela de consentimento do Google:",
  },
  {
    type: "ul",
    items: [
      "ler as suas turmas;",
      "ler o nome dos alunos dessas turmas (não acessamos o e-mail dos alunos);",
      "criar atividades como rascunho nas suas turmas, a seu pedido. Você revisa e publica cada uma no Classroom;",
      "criar arquivos no seu Google Drive, como o PDF de uma avaliação anexado a uma atividade. O MATIAS só acessa os arquivos que ele mesmo criou, nunca o resto do seu Drive.",
    ],
  },
  {
    type: "p",
    text: "Usamos esses dados só para mostrar suas turmas e criar materiais e atividades quando você pede. Não vendemos esses dados, não os usamos para publicidade e não os usamos para treinar modelos de inteligência artificial. Nossa equipe não os lê, exceto com a sua permissão, para investigar um problema de segurança ou quando a lei exigir.",
  },
  {
    type: "p",
    text: "O uso e a transferência de informações recebidas das APIs do Google pelo MATIAS seguem a [Política de Dados do Usuário dos Serviços de API do Google](https://developers.google.com/terms/api-services-user-data-policy), incluindo os requisitos de Uso Limitado.",
  },
  {
    type: "p",
    text: "Você pode remover o acesso do MATIAS à sua conta Google a qualquer momento em [myaccount.google.com/permissions](https://myaccount.google.com/permissions).",
  },

  { type: "h2", text: "Como e por que usamos os dados" },
  {
    type: "p",
    text: "Cada uso tem uma base legal da LGPD (Lei 13.709/2018, art. 7º).",
  },
  {
    type: "table",
    head: ["Finalidade", "Dados usados", "Base legal"],
    rows: [
      ["Criar e manter sua conta", "Cadastro", "Execução de contrato"],
      [
        "Responder no chat e gerar materiais",
        "Conversas e arquivos",
        "Execução de contrato",
      ],
      [
        "Integração com o Google Classroom",
        "Dados do Google Classroom",
        "Consentimento, que você pode revogar a qualquer momento",
      ],
      ["Cobrar a assinatura", "Cadastro e assinatura", "Execução de contrato"],
      [
        "Guardar registros de acesso",
        "Registros de acesso",
        "Cumprimento de obrigação legal (Marco Civil da Internet)",
      ],
      [
        "Proteger o serviço contra fraude e abuso",
        "Registros de acesso e cadastro",
        "Legítimo interesse",
      ],
      [
        "Enviar e-mails do sistema (confirmação, recuperação de senha, avisos da conta)",
        "Nome e e-mail",
        "Execução de contrato",
      ],
    ],
  },

  { type: "h2", text: "Inteligência artificial" },
  {
    type: "p",
    text: "O MATIAS usa os modelos Gemini, do Google, para gerar respostas e materiais. Para isso, enviamos ao Google a sua mensagem, o histórico da conversa e os trechos dos seus documentos que forem relevantes para o pedido.",
  },
  {
    type: "ul",
    items: [
      "Usamos a versão paga da API do Gemini. Nessa versão, pelos termos do Google, o conteúdo enviado não é usado para treinar nem melhorar os modelos do Google.",
      "Nós também não usamos suas conversas, documentos ou dados do Google Classroom para treinar modelos de inteligência artificial.",
      "Para buscar trechos nos seus documentos, eles são convertidos em representações numéricas (embeddings). Quando você apaga um documento ou uma conversa, essas representações são apagadas junto.",
      "Respostas geradas por IA podem conter erros. Revise todo material antes de usar com seus alunos.",
    ],
  },

  { type: "h2", text: "Com quem compartilhamos" },
  {
    type: "p",
    text: "Não vendemos dados pessoais. Compartilhamos dados apenas com os fornecedores abaixo, que os tratam em nosso nome e só para a finalidade indicada.",
  },
  {
    type: "table",
    head: ["Fornecedor", "O que recebe", "Para quê"],
    rows: [
      [
        "Google (API do Gemini)",
        "Mensagens, histórico da conversa e trechos de documentos",
        "Gerar respostas e materiais",
      ],
      [
        "Hostinger",
        "Todos os dados guardados pelo MATIAS",
        "Hospedar o servidor e o banco de dados",
      ],
      ["Resend", "Nome e e-mail", "Enviar e-mails do sistema"],
      [
        "Asaas",
        "Nome, e-mail e os dados de pagamento que você informa diretamente a eles",
        "Processar pagamentos por Pix e cartão",
      ],
    ],
  },
  {
    type: "p",
    text: "Alguns desses fornecedores, como o Google, tratam dados fora do Brasil. Essas transferências seguem o art. 33 da LGPD.",
  },
  {
    type: "p",
    text: "Também podemos compartilhar dados quando uma lei ou uma ordem judicial exigir.",
  },

  { type: "h2", text: "Alunos e menores de idade" },
  {
    type: "p",
    text: "O MATIAS é exclusivo para professores e profissionais da educação maiores de 18 anos. Ele não é destinado a alunos e não deve ser usado por menores de idade.",
  },
  {
    type: "p",
    text: "O MATIAS não pede dados de alunos. Se você colar nomes ou informações de alunos numa conversa, eles ficam guardados nessa conversa e são enviados à IA para gerar a resposta. Não inclua dados sensíveis de alunos, como informações de saúde ou laudos.",
  },
  {
    type: "p",
    text: "Se soubermos que uma conta pertence a um menor de 18 anos, ela será encerrada e os dados dela serão apagados.",
  },

  { type: "h2", text: "Armazenamento, retenção e segurança" },
  {
    type: "p",
    text: "Guardamos seus dados enquanto sua conta existir. Cancelar a assinatura não apaga nada: se você voltar a assinar, encontra tudo como deixou.",
  },
  {
    type: "table",
    head: ["Situação", "O que acontece"],
    rows: [
      [
        "Você apaga uma conversa ou um arquivo",
        "Removido na hora, junto com os embeddings. Some dos backups em até 30 dias",
      ],
      [
        "Você exclui sua conta",
        "O login é bloqueado na hora, a assinatura é cancelada e o acesso ao Google é revogado. Você tem 30 dias para desistir. Depois disso, todos os seus dados são apagados",
      ],
      [
        "Conta sem login por 24 meses",
        "Avisamos por e-mail. Sem resposta, a conta e os dados são apagados",
      ],
      [
        "Registros de acesso",
        "Guardados por 6 meses, como exige o Marco Civil da Internet",
      ],
      ["Backups", "Cópias criptografadas, apagadas em até 30 dias"],
    ],
  },
  {
    type: "p",
    text: "Dados de pagamento e fiscais ficam com o Asaas pelo prazo que a legislação fiscal exige.",
  },
  { type: "p", text: "Para proteger seus dados:" },
  {
    type: "ul",
    items: [
      "as conexões com o MATIAS usam HTTPS;",
      "senhas são guardadas com hash e salt, nunca em texto;",
      "backups são criptografados antes de sair do servidor;",
      "só a equipe técnica tem acesso aos dados, e apenas quando necessário.",
    ],
  },
  {
    type: "p",
    text: "Se houver um incidente de segurança que possa causar risco ou dano relevante, avisaremos as pessoas afetadas e a ANPD, como determina a LGPD (art. 48).",
  },

  { type: "h2", text: "Seus direitos" },
  {
    type: "p",
    text: "Pela LGPD (art. 18), você pode pedir a qualquer momento:",
  },
  {
    type: "ul",
    items: [
      "confirmação de que tratamos seus dados e acesso a eles;",
      "correção de dados incompletos, inexatos ou desatualizados;",
      "anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desacordo com a lei;",
      "portabilidade dos seus dados para outro fornecedor;",
      "eliminação dos dados tratados com base no seu consentimento;",
      "informação sobre com quem compartilhamos seus dados;",
      "revogação do consentimento, como desconectar o Google Classroom.",
    ],
  },
  {
    type: "p",
    text: 'Você mesmo pode apagar conversas e arquivos dentro do MATIAS. Para os outros pedidos, escreva para o e-mail do encarregado indicado em "Quem somos". Respondemos em até 15 dias. Se não ficar satisfeito, você pode reclamar à Autoridade Nacional de Proteção de Dados ([ANPD](https://www.gov.br/anpd)).',
  },

  { type: "h2", text: "Cookies, mudanças nesta política e contato" },
  {
    type: "p",
    text: "O MATIAS usa apenas cookies essenciais, que mantêm você conectado à sua conta. Eles não podem ser lidos por scripts da página. Não usamos cookies de publicidade nem ferramentas de rastreamento ou de análise de terceiros.",
  },
  {
    type: "p",
    text: "Se esta política mudar de forma relevante, avisaremos por e-mail e dentro do MATIAS antes de a mudança valer. A data no topo indica a última atualização.",
  },
  {
    type: "p",
    text: 'Dúvidas sobre privacidade: escreva para o e-mail do encarregado indicado em "Quem somos".',
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      title="Política de Privacidade do MATIAS"
      lastUpdate={LAST_UPDATE}
      blocks={sections}
    />
  );
}
