---
layout: post
title: "Como testar a saúde do motor e do câmbio com iPhone e IA: guia prático em um DCT de 3 cilindros"
lang: pt
date: 2026-12-20 18:52:05
categories: Auto
tags: [Conhecimento Automotivo, Teste de Câmbio, Vistoria de Usados, Análise de Sensores]
description: "Vai fazer test-drive em um carro usado ou suspeita de patinação ou trepidação no câmbio e só tem um iPhone à mão? Veja como gravar os sensores em movimento e usar IA para analisar marcha lenta, trepidação na arrancada e sinais de patinação nas trocas, além dos cuidados essenciais antes de sair."
keywords: "iPhone teste câmbio, IA diagnóstico automotivo, DCT 3 cilindros, trepidação embreagem, patinação embreagem, test-drive carro usado, análise sensores IMU"
image: /images/iphone-imu-upshift-crosscheck.webp
faq:
  - question: "Preciso programar por conta própria para calcular o espectro de frequência?"
    answer: "Não. Basta enviar o arquivo JSON ou CSV exportado do iPhone junto com suas anotações sobre o piso para a IA e pedir para ela alinhar os horários, analisar as vibrações e gerar os gráficos."
  - question: "Quais são os limites dessa verificação com o iPhone?"
    answer: "Neste teste prático, a taxa de amostragem medida do acelerômetro foi de cerca de 100 Hz. Até qual rotação do motor é possível acompanhar depende da taxa de amostragem, do número de cilindros e da fonte de vibração. O celular também não avalia vida útil restante da embreagem, fadiga térmica ou vazamentos de óleo."
  - question: "Por que registrar primeiro os dados em marcha lenta no semáforo?"
    answer: "Com o motor ligado e o carro parado há pouca interferência de irregularidades do asfalto, o que é ideal para estimar a direção da gravidade e observar a vibração em marcha lenta. Se houver ressonância evidente, peça a um mecânico para conferir — o celular sozinho não confirma coxins do motor cansados."
  - question: "Que tipo de trepidação na arrancada é considerada anormal?"
    answer: "Um tranco rápido ao passar por um buraco ou ao frear até parar não indica necessariamente defeito. Porém, se em arrancadas suaves no plano ou em condução bem lenta surgir repetidamente uma trepidação longitudinal contínua, vale investigar."
  - question: "Como usar o celular para identificar sinais de possível patinação?"
    answer: "Primeiro alinhe a velocidade do GPS aos dados de vibração e veja se a frequência dominante após a troca ascendente acompanha a linha de referência da marcha seguinte. Se houver desvio contínuo junto com perda de força na aceleração, procure uma oficina. Um único ponto fora da curva não basta para confirmar patinação."
---

Vai fazer test-drive em um carro usado e está sem scanner automotivo? Prenda bem o **iPhone**, grave de 5 a 10 minutos de dados dos sensores em um app e peça para a **IA analisar e gerar gráficos** — assim você faz uma triagem inicial de motor e câmbio.

Esse método funciona em diferentes quantidades de cilindros e tipos de câmbio, mudando apenas alguns detalhes na leitura. Abaixo usamos como exemplo um **carro compacto de três cilindros com câmbio de dupla embreagem (DCT)**.

---

## O que o iPhone consegue medir — e o que não consegue

O celular ajuda a apontar anomalias que merecem conferência, mas não substitui a avaliação em oficina.

- ✅ **O que dá para observar**:
  - **Marcha lenta do motor**: se a frequência dominante de vibração fica estável com o carro parado e se há ressonância evidente.
  - **Trepidação na arrancada e em baixa velocidade**: comparar vibração longitudinal e vertical com o piso para ver se o tremor se repete.
  - **Sinais de possível patinação**: cruzar velocidade e frequência dominante para ver se os pontos após a troca de marcha fogem continuamente da linha de referência.
- ❌ **O que é difícil confirmar só pelo celular**:
  - **Trocas em alta rotação e fadiga térmica**: a taxa de amostragem limita as frequências rastreáveis, e um test-drive curto nem sempre reproduz falhas que só aparecem com o conjunto bem quente.

> **Diferenças conforme o tipo de câmbio**:
> - **DCT (dupla embreagem) / AMT (automatizado de embreagem simples)**: relações fixas permitem comparar a mudança de frequência antes e depois da troca para achar trechos suspeitos de patinação.
> - **Automático convencional (AT com conversor de torque)**: em baixa velocidade ocorre escorregamento hidráulico normal. Sem saber se o bloqueio (lock-up) está acoplado, não julgue patinação apenas pelas linhas de referência.
> - **CVT (transmissão continuamente variável)**: como a relação muda de forma contínua, linhas de marchas fixas não se aplicam, mas ainda é possível observar trepidação na arrancada e na marcha lenta.

---

## Cuidados antes da prática: o que motorista e iPhone precisam fazer

Para a IA separar buracos do asfalto de vibrações do carro, o segredo é **prender o celular direito e anotar eventos da via**.

### 1. Quatro pontos no iPhone
- **App e taxa de amostragem**: baixe um aplicativo de registro de sensores e ative obrigatoriamente o **acelerômetro bruto (em 100 Hz), o giroscópio e a velocidade GPS**.
- **Localização e sinal**: libere a "Localização Precisa" para o app e confirme o sinal de GPS antes de sair. Se a película automotiva metálica atrapalhar a recepção, aproxime o aparelho de um vidro lateral.
- **Apoiado plano e sem mexer**: fixe o celular em uma superfície rígida e plana ao lado da alavanca de câmbio — evite porta-copos, colo ou suportes pendurados que balançam. Não mova o aparelho durante a gravação, senão a IA terá dificuldade para identificar o eixo frente/trás do carro.
- **Sem economia de energia**: desligue o "Modo Pouca Energia" para evitar que o sistema reduza a taxa de amostragem ou interrompa a gravação no meio do trajeto.

### 2. Dois cuidados para o motorista
- **Segurança em primeiro lugar**: inicie a gravação antes de sair e pare somente após estacionar. Se precisar mexer no celular em movimento, peça ajuda ao passageiro.
- **Anote eventos do piso**: por volta de qual segundo passou por um buraco, lombada, freou até parar ou deu ré na vaga? Informe à IA para evitar falsos alarmes.

### 3. Quatro manobras obrigatórias no test-drive
Quando o trânsito e os limites permitirem, inclua estes quatro momentos:
1. **20–30 segundos parado em marcha lenta no semáforo**: fornece à IA uma referência limpa de gravidade e marcha lenta.
2. **Várias arrancadas suaves e condução bem lenta (5–15 km/h) no plano**: mostra se a trepidação na carroceria se repete.
3. **Aceleração progressiva até 60–70 km/h**: faz o câmbio subir marchas em sequência e registra trocas em velocidade constante ou carga leve.
4. **Marcha à ré em local plano e aberto**: pare totalmente, engate a ré, confira o entorno e recue devagar observando se há tranco forte no engate ou trepidação contínua ao recuar.

---

## Depois de enviar à IA, foque nestes 3 resultados

Envie o arquivo exportado pelo iPhone (JSON / CSV) e as anotações de percurso para a IA alinhar horários, filtrar e plotar. Se quiser traçar as linhas de referência originais, informe também **as relações de marcha, a relação final (diferencial) e a medida dos pneus do eixo motriz**.

### 1. Marcha lenta no semáforo: veja se a frequência é estável
Na marcha lenta, a frequência dominante e seus harmônicos costumam ficar estáveis, variando conforme o número de cilindros e a rotação (ex.: 700–900 rpm). Se a frequência oscilar demais ou houver um ronco grave forte, peça revisão da marcha lenta e dos coxins do motor.

![Espectro de vibração e frequência dominante em 22 segundos parado](/images/iphone-imu-idle-spectrum.webp)
*▲ O pico azul acima mostra que a vibração mais forte deste carro parado fica perto de 22,5 Hz. A linha verde abaixo varia pouco entre 22,2 e 23,0 Hz. Ao testar outro carro, observe se a linha verde é estável, sem buscar o mesmo número.*

### 2. Trepidação na arrancada: compare vibração longitudinal, vertical e piso
Peça à IA para filtrar as vibrações longitudinal e vertical entre **6 e 18 Hz** e plotá-las na mesma escala. Veja primeiro se as duas linhas sobem juntas e depois compare com as anotações do trajeto.

![Visão geral das arrancadas e formas de onda de vibração em baixa velocidade](/images/iphone-imu-launch-waveforms.webp)
*▲ A linha vermelha é a vibração longitudinal e a cinza é a vertical (eixo esquerdo). A linha azul é a aceleração longitudinal e a verde tracejada é a velocidade (eixo direito). No trecho 3, por volta de 212 s, vermelha e cinza sobem juntas — vale lembrar se o piso era irregular naquele ponto.*

- **Tranco isolado**: passar sobre juntas de dilatação, tachões ou frear até parar pode gerar um impacto breve. Um pico isolado não comprova defeito.
- **Vale investigar**: se em arrancadas suaves no plano ou em velocidade muito baixa surgir repetidamente **vibração longitudinal contínua quase sem movimento vertical**, peça para verificar embreagem ou atuador.

**Na marcha à ré a leitura é igual.** Localize primeiro o trecho de ré e veja se a vibração é pontual ou continua até parar.

![Velocidade estimada e espectro longitudinal/vertical ao estacionar de ré](/images/iphone-imu-parking-reverse.webp)
*▲ A faixa sombreada entre cerca de 539 e 547 s marca o trecho estimado de ré. A linha verde tracejada mostra a velocidade estimada pela aceleração do celular (valores negativos = movimento para trás). Compare a linha vermelha longitudinal com a sensação real na manobra.*

### 3. Sinais de patinação nas trocas? Cruze velocidade e frequência
Peça primeiro à IA para alinhar a velocidade GPS com os dados do acelerômetro. Neste teste foi corrigido um atraso de cerca de **0,5 segundo**; a latência pode variar conforme celular ou app. Depois confira as linhas de referência usando relações de fábrica e medida dos pneus.

![Distribuição de velocidade e frequência de vibração com linhas de referência estimadas](/images/iphone-imu-gear-map.webp)
*▲ Observe primeiro o gráfico da esquerda. Cada ponto representa velocidade e frequência dominante em um intervalo, e as linhas tracejadas são as referências estimadas pelos dados reais. Seguindo a mesma diagonal para a direita, maior velocidade gera maior frequência.*

![Troca de frequência dominante antes e depois da passagem para marcha superior em velocidade parecida](/images/iphone-imu-upshift-crosscheck.webp)
*▲ As duas faixas sombreadas ficam perto de 59 km/h, e a mediana da frequência dominante cai de 30,67 Hz para 24,47 Hz. Após corrigir a pequena diferença de velocidade, a razão medida foi de 0,7981 — cerca de 0,81% de diferença para a razão teórica de 5.ª para 6.ª marcha (0,8046).*

- **Como interpretar**: há um ponto claramente alto por volta de 135 s, mas os pontos seguintes acompanham de perto a linha de 6.ª marcha. Esse trecho **não mostra sinais claros de patinação contínua**, embora não descarte patinação em outras condições de uso.

---

> **⚠️ Atenção**: O método acima detecta apenas parte das possíveis anomalias e serve como referência para inspeção posterior. Mesmo sem alterações nos dados, isso não garante que o carro esteja perfeito; fique sempre atento a ruídos, vibrações ou trancos durante o test-drive.
