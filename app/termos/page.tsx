import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal-document";

export const metadata: Metadata = {
  // The root layout's template turns this into "Termos de Uso | MATIAS".
  title: "Termos de Uso",
  description:
    "As regras para usar o MATIAS, assistente de inteligência artificial para professores da Matita.",
  alternates: { canonical: "/termos" },
};

const LAST_UPDATE = "16/12/2026 - 11:20";

const CONTENT = `
## Sobre estes termos

Estes Termos de Uso são as regras para usar o MATIAS, um assistente de inteligência artificial para professores oferecido pela Matita Tecnologia Educacional Ltda., CNPJ 30.925.075/0001-44, com sede na Rua Capané, 69, compl. Edif. 5321/92, Granja Carolina, Cotia/SP, CEP 06700-180.

Ao criar uma conta ou usar o MATIAS, você concorda com estes termos e com a nossa [Política de Privacidade](/privacidade), que explica como tratamos seus dados. Se não concordar, não use o MATIAS.

## Quem pode usar

O MATIAS é exclusivo para professores e profissionais da educação maiores de 18 anos. Ele não é destinado a alunos e não deve ser usado por menores de idade.

Se soubermos que uma conta pertence a um menor de 18 anos, ela será encerrada.

## Sua conta

- informe dados verdadeiros ao criar a conta e mantenha-os atualizados;
- a conta é pessoal: não compartilhe seu acesso com outras pessoas;
- guarde sua senha com segurança. Você é responsável pelo que for feito com a sua conta;
- se suspeitar de acesso indevido, troque a senha e nos avise.

## O que o MATIAS oferece

O MATIAS ajuda a criar planos de aula, lições, rubricas, avaliações e outros materiais, a partir do que você pede e dos documentos que você envia. Com o Google Classroom conectado, ele mostra suas turmas e cria atividades como rascunho, para você revisar e publicar.

Há um plano gratuito, com limites de uso por semana, e planos pagos, com limites maiores e recursos extras, como as ferramentas do Google Classroom. Os limites e preços de cada plano estão na página de planos dentro do MATIAS.

## Planos, pagamento e cancelamento

- os pagamentos são processados pelo Asaas, por Pix ou cartão de crédito. Os dados de cartão ficam só com o Asaas, nunca no MATIAS;
- a assinatura é renovada ao fim de cada período (mensal ou anual), pelo preço vigente;
- você pode cancelar a assinatura a qualquer momento. O acesso ao plano pago continua até o fim do período já pago;
- cancelar a assinatura não apaga sua conta nem seus dados: ela volta para o plano gratuito;
- se mudarmos o preço de um plano, avisaremos com antecedência, e o novo preço só vale a partir da renovação seguinte.

Pelo Código de Defesa do Consumidor (art. 49), você pode desistir da primeira contratação de um plano pago em até 7 dias, com reembolso integral. Para pedir, escreva para [elifas@matita.com.br](mailto:elifas@matita.com.br).

## Uso aceitável

Ao usar o MATIAS, você não pode:

- violar leis ou direitos de outras pessoas, inclusive direitos autorais;
- enviar conteúdo ilegal, discriminatório, que incite violência ou que exponha alguém;
- tentar acessar contas, dados ou sistemas que não são seus;
- usar robôs, scripts ou outros meios automáticos para acessar o MATIAS, ou tentar contornar os limites do seu plano;
- revender o acesso ou usar o MATIAS para criar um serviço concorrente.

## Seu conteúdo e os materiais gerados

Os documentos que você envia continuam sendo seus. Você só deve enviar materiais que tem o direito de usar.

Você nos autoriza a guardar e processar esse conteúdo apenas para fazer o MATIAS funcionar para você, como descrito na [Política de Privacidade](/privacidade). Não usamos suas conversas, documentos ou dados do Google Classroom para treinar modelos de inteligência artificial.

Os materiais gerados pelo MATIAS a seu pedido são seus para usar, adaptar e compartilhar com seus alunos.

O nome MATIAS, a marca, o código e o design do serviço pertencem à Matita Tecnologia Educacional.

## Inteligência artificial

As respostas e os materiais do MATIAS são gerados por inteligência artificial e podem conter erros, informações desatualizadas ou inadequadas para a sua turma. Revise todo material antes de usar com seus alunos. A decisão pedagógica e o conteúdo que você publica são de sua responsabilidade.

## Google Classroom e outros serviços

A integração com o Google Classroom é opcional e depende da sua autorização na tela de consentimento do Google. Você pode desconectar a qualquer momento nas configurações do MATIAS ou em [myaccount.google.com/permissions](https://myaccount.google.com/permissions).

O uso do Google Classroom e do Google Drive também segue os termos do Google. Não somos responsáveis por falhas ou mudanças nesses serviços.

## Dados de alunos

O MATIAS não pede dados de alunos. Se você colar nomes ou informações de alunos numa conversa, faça isso só quando for necessário e de acordo com as regras da sua escola. Não inclua dados sensíveis de alunos, como informações de saúde ou laudos.

## Disponibilidade e mudanças no serviço

Trabalhamos para manter o MATIAS no ar, mas ele pode ficar indisponível por manutenção, falhas técnicas ou problemas em fornecedores. Podemos mudar, adicionar ou remover recursos. Se uma mudança tirar algo importante de um plano pago, avisaremos antes.

## Responsabilidade

Na medida permitida pela lei, a Matita Tecnologia Educacional não responde por danos causados pelo uso de materiais gerados pelo MATIAS sem revisão, por conteúdo que você enviou ou por falhas de serviços de terceiros. Nada nestes termos limita os seus direitos como consumidor.

## Suspensão e encerramento

Você pode excluir sua conta a qualquer momento. O que acontece com os seus dados está explicado na [Política de Privacidade](/privacidade).

Podemos suspender ou encerrar uma conta que viole estes termos ou a lei. Quando possível, avisaremos antes e explicaremos o motivo.

## Mudanças nestes termos

Se estes termos mudarem de forma relevante, avisaremos por e-mail e dentro do MATIAS antes de a mudança valer. A data no topo indica a última atualização. Se continuar usando o MATIAS depois disso, você concorda com os novos termos.

## Lei aplicável e contato

Estes termos seguem as leis do Brasil. Qualquer disputa pode ser levada ao foro do seu domicílio, como garante o Código de Defesa do Consumidor.

Dúvidas sobre estes termos: escreva para [elifas@matita.com.br](mailto:elifas@matita.com.br) ou ligue para (11) 94226-4135.
`;

export default function TermsOfUsePage() {
  return (
    <LegalDocument
      title="Termos de Uso do MATIAS"
      lastUpdate={LAST_UPDATE}
      content={CONTENT}
    />
  );
}
