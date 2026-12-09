export const exams = [
  {
    id: "av1",
    title: "Avaliação 1 (Av1)",
    description: "Banco completo com as 26 questões",
    questions: [
      {
        id: 1,
        text: "O banco de dados orientado a grafos Neo4j baseia-se num modelo de grafos de Propriedades. A estrutura fundamental desse modelo é composta por três componentes principais: \n_________, Relacionamentos e _________.",
        options: ["Graus", "Conjuntos", "Arestas", "Nós"],
        correctAnswer: 3
      },
      {
        id: 2,
        text: "Na sintaxe do Cypher mostrada abaixo, que seria usada para a criação de um nó e um relacionamento no Neo4j: \nCREATE (p1:Person)-[r:KNOWS]->(p2:Person)\nQuais são os tipos/labels dos nós e o tipo do relacionamento criados?",
        options: ["CREATE, KNOWS, Person", "Person, KNOWS", "(p1:Person), [r:KNOWS], (p2:Person)", "p1, p2, r"],
        correctAnswer: 1
      },
      {
        id: 3,
        text: "Num banco de dados de Grafos os relacionamentos não são representados por:",
        options: ["Matriz de Adjacência", "Grafos", "Lista de Adjacência", "Matriz de Incidência"],
        correctAnswer: 1
      },
      {
        id: 4,
        text: "Grafos (ou redes) são estruturas de dados compostas de duas partes básicas: _______ (ou vértices) e _______ (ou arestas, ou arcos). Qual alternativa tem nomes alternativos para essas partes?",
        options: ["Nós e Relacionamentos", "Entidades e Relacionamentos", "Nós e Links", "Objetos e Ligações"],
        correctAnswer: 0
      },
      {
        id: 5,
        text: "O relacionamento abaixo foi criado com qual instrução/código:\n(Keanu Reeves)-[ACTED_IN]->(The Matrix)",
        options: [
          "CREATE (p:Person {name: 'Keanu Reeves'})-[ACTED_IN {roles:['Neo']}]->(m:Movie {title:'The Matrix'})",
          "CREATE (p:Person {name: 'Keanu Reeves'})-[r:ACTED_IN {roles:['Neo']}]-(m:Movie {title:'The Matrix'})",
          "CREATE (p:Person {name: 'Keanu Reeves'})<-[r:ACTED_IN {roles:['Neo']}]-(m:Movie {title:'The Matrix'})",
          "CREATE (p:Person {name: 'Keanu Reeves'})-[r:ACTED_IN {roles:['Neo']}]->(m:Movie {title:'The Matrix'})"
        ],
        correctAnswer: 3
      },
      {
        id: 6,
        text: "Em um grafo de rede social, com 6 vértices representando pessoas (A, B, C, D, E, F) e arestas representando 'amizades', qual a distância (em saltos/arestas) entre a pessoa 'A' e a pessoa 'F'?",
        options: ["5", "4", "3", "2"],
        correctAnswer: 3
      },

      // --- Prova 2 ---
      {
        id: 7,
        text: "Na estrutura de dados em árvore (uma especialização de um grafo), a principal característica é:",
        options: [
          "Pode conter ciclos.",
          "Cada nó pode ter múltiplos pais.",
          "Não possui um nó raiz.",
          "As folhas não podem ter filhos, ou seja, grau zero de saída."
        ],
        correctAnswer: 3
      },
      {
        id: 8,
        text: "No Neo4j o uso dos colchetes [] representa:",
        options: ["Labels", "Nós", "Relacionamentos", "Propriedades"],
        correctAnswer: 2
      },
      {
        id: 9,
        text: "Um banco de dados NoSQL do tipo 'Chave-Valor' armazena dados onde cada valor é acessado através de uma chave única. No Redis, quais comandos são usados para salvar e recuperar campos de um hash?",
        options: ["SADD e SMEMBERS", "LPUSH e LPOP", "SET e GET", "HSET e HGET"],
        correctAnswer: 3
      },
      {
        id: 10,
        text: "Em JSON a estrutura que representa uma coleção ordenada de valores é:",
        options: ["Array", "String", "Number", "Objeto"],
        correctAnswer: 0
      },
      {
        id: 11,
        text: "Qual formato de dados do MongoDB?",
        options: ["CSV", "XML", "JSON", "BSON"],
        correctAnswer: 3
      },

      // --- Av3 ---
      {
        id: 12,
        text: "As propriedades de uma transação, geralmente chamadas de propriedades ACID, determinam que uma transação é indivisível, ou seja, todas as suas operações devem ser executadas com sucesso ou nenhuma delas deve ser executada. A qual propriedade essa descrição se refere?",
        options: ["Consistência", "Isolamento", "Durabilidade", "Atomicidade"],
        correctAnswer: 3
      },
      {
        id: 13,
        text: "Uma transação que foi concluída com sucesso e teve todas as suas alterações gravadas de forma permanente no banco de dados está em qual estado?",
        options: ["Ativa", "Falha", "Abortada", "Efetivada (Committed)"],
        correctAnswer: 3
      },
      {
        id: 14,
        text: "O problema do 'Deadlock' (Impasse) em controle de concorrência ocorre quando:",
        options: [
          "O banco de dados falha e perde os dados antes do commit.",
          "Duas transações atualizam o mesmo dado simultaneamente sem bloqueio.",
          "Duas ou mais transações ficam esperando indefinidamente pelo bloqueio de recursos uns dos outros.",
          "Uma transação lê um dado que está sendo modificado por outra transação não efetivada."
        ],
        correctAnswer: 2
      },
      {
        id: 15,
        text: "Em controle de concorrência, o protocolo de bloqueio em duas fases (2PL) garante:",
        options: ["Recuperabilidade", "Ausência de deadlocks", "Que transações nunca sejam abortadas", "Seriabilidade (Serializability)"],
        correctAnswer: 3
      },
      {
        id: 16,
        text: "A propriedade de Isolamento das transações (ACID) tem como objetivo principal:",
        options: [
          "Assegurar que as restrições de integridade não sejam violadas.",
          "Fazer com que as transações concorrentes não interfiram umas nas outras, aparentando execução sequencial.",
          "Garantir que as falhas de hardware não afetem o banco de dados.",
          "Permitir que uma transação seja dividida em subtarefas."
        ],
        correctAnswer: 1
      },

      // --- Simulado P3 ---
      {
        id: 17,
        text: "Um escalonamento (schedule) de transações é dito serial se:",
        options: [
          "Ele permite maior concorrência do que outros tipos de escalonamentos.",
          "Ele garante a ausência de anomalias como leitura suja.",
          "As operações de diferentes transações se intercalam de forma otimizada.",
          "As transações são executadas uma após a outra, sem intercalação de suas operações."
        ],
        correctAnswer: 3
      },
      {
        id: 18,
        text: "Considere o problema da Leitura Suja (Dirty Read). Ele ocorre quando:",
        options: [
          "Uma transação lê um conjunto de registros e depois descobre novos registros inseridos por outra transação.",
          "Uma transação lê duas vezes o mesmo dado e obtém valores diferentes porque outra o alterou.",
          "Duas transações gravam no mesmo item de dado simultaneamente.",
          "Uma transação lê um valor modificado por outra transação que ainda não foi efetivada (committed)."
        ],
        correctAnswer: 3
      },
      {
        id: 19,
        text: "Qual dos seguintes níveis de isolamento é o mais restritivo no SQL, prevenindo Leituras Sujas, Leituras Não-Repetíveis e Leituras Fantasmas?",
        options: ["READ UNCOMMITTED", "READ COMMITTED", "REPEATABLE READ", "SERIALIZABLE"],
        correctAnswer: 3
      },
      {
        id: 20,
        text: "Ao utilizar Bloqueios Compartilhados (Shared Locks) e Bloqueios Exclusivos (Exclusive Locks), qual é a regra básica?",
        options: [
          "Múltiplas transações podem obter Bloqueios Compartilhados no mesmo item para leitura simultânea.",
          "Nenhuma outra transação pode obter bloqueios se uma transação tiver um Bloqueio Compartilhado.",
          "Um Bloqueio Exclusivo pode ser compartilhado com uma única outra transação.",
          "Um Bloqueio Compartilhado permite tanto leitura quanto escrita por outras transações."
        ],
        correctAnswer: 0
      },
      {
        id: 21,
        text: "O grafo de precedência (ou grafo de serialização) é usado para:",
        options: [
          "Garantir a propriedade de Durabilidade.",
          "Detectar deadlocks entre transações.",
          "Definir a ordem em que as transações chegaram ao sistema.",
          "Determinar se um escalonamento é serializável quanto ao conflito (conflict serializable)."
        ],
        correctAnswer: 3
      },

      // --- Simulado ---
      {
        id: 22,
        text: "O SGBD deve garantir que, se uma transação executar algumas atualizações e depois falhar, essas atualizações sejam desfeitas da base de dados. Essa propriedade é a:",
        options: ["Durabilidade", "Isolamento", "Atomicidade", "Consistência"],
        correctAnswer: 2
      },
      {
        id: 23,
        text: "Um escalonamento é dito recuperável se...",
        options: [
          "Ele não contém ciclos no grafo de precedência.",
          "Nenhuma transação no escalonamento for efetivada (committed) até que todas as transações que gravaram itens lidos por ela sejam efetivadas.",
          "Ele for equivalente a um escalonamento serial.",
          "Nenhuma transação lê dados que foram gravados por transações não efetivadas."
        ],
        correctAnswer: 1
      },
      {
        id: 24,
        text: "Qual anomalia ocorre quando uma transação T1 lê um item modificado por T2, e T2 depois é abortada?",
        options: ["Atualização Perdida", "Leitura não-repetível", "Leitura Suja", "Leitura fantasma"],
        correctAnswer: 2
      },
      {
        id: 25,
        text: "No Redis, qual estrutura de dados usaríamos para modelar um conjunto de tags únicas associadas a um artigo?",
        options: ["List", "Hash", "String", "Set"],
        correctAnswer: 3
      },
      {
        id: 26,
        text: "Em MongoDB, o equivalente a uma 'Tabela' em bancos relacionais é chamado de:",
        options: ["Documento", "Banco de dados", "Chave", "Coleção"],
        correctAnswer: 3
      }
    ]
  },
  {
    id: "av2",
    title: "Avaliação 2 (Av2)",
    description: "Banco com as 20 questões da Avaliação 2",
    questions: [
      {
        id: 1,
        text: "O banco de dados NoSQL tem sido adotado largamente no mercado porque resolve o principal problema dos bancos de dados relacionais que era a dificuldade de escalar horizontalmente (scale-out) para atender altas cargas de trabalho.",
        options: ["Falso", "Verdadeiro"],
        correctAnswer: 1
      },
      {
        id: 2,
        text: "A estrutura de lista do Redis permite que se implemente filas e pilhas. O comando usado para inserir elementos no fim da lista (fila) e o comando usado para retirar elementos do início da lista são respectivamente:",
        options: ["rpush e lpop", "lpush e rpop", "lpush e lpop", "rpush e rpop"],
        correctAnswer: 0
      },
      {
        id: 3,
        text: "No Redis qual tipo de estrutura de dados é mais adequado para armazenar e realizar operações sobre conjuntos (ex: união, interseção) de elementos únicos onde a ordem não é importante?",
        options: ["Set", "Sorted Set", "Hash", "List"],
        correctAnswer: 0
      },
      {
        id: 4,
        text: "Qual o comando REDIS utilizado para obter o valor de uma chave chamada 'aluno'?",
        options: ["get aluno", "select aluno", "find aluno", "fetch aluno"],
        correctAnswer: 0
      },
      {
        id: 5,
        text: "O JSON (JavaScript Object Notation) é constituído de duas estruturas principais. Uma delas é uma coleção de pares nome/valor. Essa estrutura é também conhecida como:",
        options: ["objeto, dicionário ou hash (delimitado por {})", "array, vetor ou lista (delimitado por [])", "string, delimitado por aspas duplas", "número, sem delimitador"],
        correctAnswer: 0
      },
      {
        id: 6,
        text: "Na estrutura de dados JSON existe o conceito de array, o qual é uma lista ordenada de valores. O array no JSON é delimitado por:",
        options: ["Chaves { }", "Parênteses ( )", "Colchetes [ ]", "Aspas duplas \" \""],
        correctAnswer: 2
      },
      {
        id: 7,
        text: "Um banco de dados MongoDB armazena dados em documentos BSON. O valor de um campo de um documento pode ser:",
        options: ["Apenas tipos primitivos", "Apenas outros documentos ou arrays", "Qualquer tipo de dado BSON (incluindo arrays e sub-documentos)", "Apenas strings"],
        correctAnswer: 2
      },
      {
        id: 8,
        text: "Para retornar todos os documentos de uma coleção chamada 'funcionarios' no MongoDB, o comando correto é:",
        options: ["db.funcionarios.select()", "db.funcionarios.find()", "db.funcionarios.get()", "db.funcionarios.fetchAll()"],
        correctAnswer: 1
      },
      {
        id: 9,
        text: "Para retornar todos os documentos da coleção 'produtos', mas mostrando apenas o campo 'nome' (e omitindo o '_id'), o comando correto no MongoDB é:",
        options: ["db.produtos.find({}, {nome: 1, _id: 0})", "db.produtos.find({nome: 1, _id: 0})", "db.produtos.select(nome)", "db.produtos.find({}, {nome: true, _id: false})"],
        correctAnswer: 0
      },
      {
        id: 10,
        text: "Deseja-se retornar todos os documentos da coleção 'alunos' onde a idade seja maior ou igual a 18. O comando correto no MongoDB é:",
        options: ["db.alunos.find({idade: {$gte: 18}})", "db.alunos.find({idade: {>= 18}})", "db.alunos.find({idade: {$gt: 18}})", "db.alunos.find({idade: '>= 18'})"],
        correctAnswer: 0
      },
      {
        id: 11,
        text: "Os bancos de dados NoSQL podem ser classificados em quatro categorias principais. Qual das alternativas abaixo NÃO representa uma dessas categorias?",
        options: ["Chave-Valor", "Orientado a Documentos", "Orientado a Grafos", "Orientado a Relacionamentos (Tabelas)"],
        correctAnswer: 3
      },
      {
        id: 12,
        text: "O Redis é um banco in-memory. Quais são as principais formas de persistência que o Redis oferece para não perder os dados em caso de reinicialização?",
        options: ["RDB (Redis Database Snapshot) e AOF (Append Only File)", "Apenas AOF", "O Redis não suporta persistência", "SQL Dump e CSV"],
        correctAnswer: 0
      },
      {
        id: 13,
        text: "Em bancos de dados relacionais, os dados são organizados em Tabelas. No MongoDB (orientado a documentos), o equivalente a uma Tabela é chamado de:",
        options: ["Documento", "Coleção (Collection)", "Array", "Database"],
        correctAnswer: 1
      },
      {
        id: 14,
        text: "No MongoDB, todo documento armazenado em uma coleção deve possuir um campo que atua como chave primária única. Qual é o nome padrão desse campo?",
        options: ["id", "_id", "pk", "objectId"],
        correctAnswer: 1
      },
      {
        id: 15,
        text: "O comando usado para atualizar o primeiro documento que corresponde a um filtro de pesquisa no MongoDB é o:",
        options: ["db.collection.update()", "db.collection.updateOne()", "db.collection.modify()", "db.collection.change()"],
        correctAnswer: 1
      },
      {
        id: 16,
        text: "No MongoDB, qual operador é usado no comando update para adicionar um elemento a um array existente dentro de um documento?",
        options: ["$add", "$push", "$insert", "$append"],
        correctAnswer: 1
      },
      {
        id: 17,
        text: "Para excluir todos os documentos de uma coleção 'logs' que foram criados antes do ano de 2020 (campo 'ano' menor que 2020), o comando é:",
        options: ["db.logs.deleteMany({ano: {$lt: 2020}})", "db.logs.remove({ano: < 2020})", "db.logs.drop({ano: {$lt: 2020}})", "db.logs.deleteAll({ano: {$lt: 2020}})"],
        correctAnswer: 0
      },
      {
        id: 18,
        text: "Uma diferença fundamental na modelagem de dados entre bancos relacionais e NoSQL (como MongoDB) é:",
        options: ["NoSQL exige um esquema (schema) rígido antes de inserir os dados.", "Bancos relacionais favorecem a desnormalização de dados.", "MongoDB permite flexibilidade de esquema (schema-less), onde documentos na mesma coleção podem ter estruturas diferentes.", "Bancos relacionais não suportam chaves estrangeiras."],
        correctAnswer: 2
      },
      {
        id: 19,
        text: "No Redis, se você quiser adicionar um elemento 'tarefa1' ao início de uma lista chamada 'fila_de_tarefas', você usaria o comando:",
        options: ["LPUSH fila_de_tarefas tarefa1", "RPUSH fila_de_tarefas tarefa1", "LADD fila_de_tarefas tarefa1", "PUSH fila_de_tarefas tarefa1"],
        correctAnswer: 0
      },
      {
        id: 20,
        text: "No Redis, para armazenar múltiplos campos e valores em uma chave de Hash (por exemplo, guardar nome, idade e email de um usuário), qual comando é o mais apropriado?",
        options: ["HMSET (ou HSET)", "HGETALL", "MSET", "SETMULTI"],
        correctAnswer: 0
      }
    ]
  },
  {
    id: "av3",
    title: "Avaliação 3 (Av3)",
    description: "Banco com as 21 questões da Avaliação 3 (Transações, Controle de Concorrência e Índices)",
    questions: [
      {
        id: 1,
        text: "[1] As propriedades de uma transação, geralmente chamadas de propriedades ACID, determinam que uma transação é indivisível, ou seja, todas as suas operações devem ser executadas com sucesso ou nenhuma delas deve ser executada. A qual propriedade essa descrição se refere?",
        options: ["Atomicidade", "Isolamento", "Durabilidade", "Consistência"],
        correctAnswer: 0
      },
      {
        id: 2,
        text: "[2] Uma transação que foi concluída com sucesso e teve todas as suas alterações gravadas de forma permanente no banco de dados está em qual estado?",
        options: ["Ativa", "Efetivada (Committed)", "Falha", "Abortada"],
        correctAnswer: 1
      },
      {
        id: 3,
        text: "[3] O problema do 'Deadlock' (Impasse) em controle de concorrência ocorre quando:",
        options: ["Uma transação lê um dado que está sendo modificado por outra transação não efetivada.", "Duas ou mais transações ficam esperando indefinidamente pelo bloqueio de recursos uns dos outros.", "O banco de dados falha e perde os dados antes do commit.", "Duas transações atualizam o mesmo dado simultaneamente sem bloqueio."],
        correctAnswer: 1
      },
      {
        id: 4,
        text: "[4] Em controle de concorrência, o protocolo de bloqueio em duas fases (2PL) garante:",
        options: ["Seriabilidade (Serializability)", "Recuperabilidade", "Que transações nunca sejam abortadas", "Ausência de deadlocks"],
        correctAnswer: 0
      },
      {
        id: 5,
        text: "[5] Qual a finalidade de um Sistema Gerenciador de Banco de Dados (SGBD) em um ambiente computacional moderno?",
        options: ["a) É um software destinado a melhorar a comunicação entre a rede de computadores e a internet.", "b) É uma coleção de dados que são gerados a partir do Windows, que formam a base para criação de planilhas.", "c) É um software criado com a finalidade de facilitar o acesso a todos os aplicativos de um sistema operacional.", "d) É um software que fornece uma interface entre os dados e os programas de aplicativos, permitindo criar, manipular e gerenciar os dados."],
        correctAnswer: 3
      },
      {
        id: 6,
        text: "[6] A propriedade de Isolamento das transações (ACID) tem como objetivo principal:",
        options: ["a) Fazer com que as transações concorrentes não interfiram umas nas outras, aparentando execução sequencial.", "b) Permitir que uma transação seja dividida em subtarefas.", "c) Garantir que as falhas de hardware não afetem o banco de dados.", "d) Assegurar que as restrições de integridade não sejam violadas."],
        correctAnswer: 0
      },
      {
        id: 7,
        text: "[7] O problema do 'Deadlock' (Impasse) em controle de concorrência ocorre quando:",
        options: ["a) Uma transação lê um dado que está sendo modificado por outra transação não efetivada.", "b) Duas transações atualizam o mesmo dado simultaneamente sem bloqueio.", "c) Duas ou mais transações ficam esperando indefinidamente pelo bloqueio de recursos uns dos outros.", "d) O banco de dados falha e perde os dados antes do commit."],
        correctAnswer: 2
      },
      {
        id: 8,
        text: "[8] Ao utilizar Bloqueios Compartilhados (Shared Locks) e Bloqueios Exclusivos (Exclusive Locks), qual é a regra básica?",
        options: ["a) Múltiplas transações podem obter Bloqueios Compartilhados no mesmo item para leitura simultânea.", "b) Nenhuma outra transação pode obter bloqueios se uma transação tiver um Bloqueio Compartilhado.", "c) Um Bloqueio Compartilhado permite tanto leitura quanto escrita por outras transações.", "d) Um Bloqueio Exclusivo pode ser compartilhado com uma única outra transação."],
        correctAnswer: 0
      },
      {
        id: 9,
        text: "[9] Considere o problema da Leitura Suja (Dirty Read). Ele ocorre quando:",
        options: ["a) Uma transação lê um conjunto de registros e depois descobre novos registros inseridos por outra transação.", "b) Duas transações gravam no mesmo item de dado simultaneamente.", "c) Uma transação lê duas vezes o mesmo dado e obtém valores diferentes porque outra o alterou.", "d) Uma transação lê um valor modificado por outra transação que ainda não foi efetivada (committed)."],
        correctAnswer: 3
      },
      {
        id: 10,
        text: "[10] Qual dos seguintes níveis de isolamento é o mais restritivo no SQL, prevenindo Leituras Sujas, Leituras Não-Repetíveis e Leituras Fantasmas?",
        options: ["a) READ UNCOMMITTED", "b) READ COMMITTED", "c) SERIALIZABLE", "d) REPEATABLE READ"],
        correctAnswer: 2
      },
      {
        id: 11,
        text: "[11] Em um banco de dados orientado a grafos (como o Neo4j), o que é uma transação?",
        options: ["a) Uma consulta que apenas lê dados, sem modificá-los.", "b) Um backup automático do banco de dados.", "c) Uma unidade lógica de trabalho que executa uma ou mais operações como um único bloco indivisível.", "d) Uma conexão entre dois nós (vértices)."],
        correctAnswer: 2
      },
      {
        id: 12,
        text: "[12] No Neo4j (via interface ou driver), qual comando é tipicamente usado para confirmar permanentemente as alterações feitas em uma transação?",
        options: ["a) COMMIT", "b) SAVE", "c) CONFIRM", "d) END"],
        correctAnswer: 0
      },
      {
        id: 13,
        text: "[13] Se ocorrer um erro durante uma transação no Neo4j e você desejar desfazer todas as alterações feitas, qual comando é usado?",
        options: ["a) CANCEL", "b) UNDO", "c) ROLLBACK", "d) ABORT"],
        correctAnswer: 2
      },
      {
        id: 14,
        text: "[14] No Neo4j (Browser ou driver), como você normalmente inicia uma nova transação explícita?",
        options: ["a) START TRANSACTION", "b) BEGIN", "c) NEW TRANSACTION", "d) INIT"],
        correctAnswer: 1
      },
      {
        id: 15,
        text: "[15] A criação de uma restrição de unicidade (UNIQUE constraint) no Neo4j ajuda a garantir qual propriedade ACID, evitando que transações concorrentes criem nós duplicados?",
        options: ["a) Durabilidade", "b) Atomicidade", "c) Consistência", "d) Isolamento"],
        correctAnswer: 2
      },
      {
        id: 16,
        text: "[16] O Neo4j suporta controle de concorrência. Qual é o comportamento padrão quando duas transações tentam modificar o mesmo nó simultaneamente no Neo4j?",
        options: ["a) A segunda transação abortará imediatamente (Erro).", "b) A segunda transação aguardará até que a primeira seja concluída (bloqueio/lock).", "c) Ambas as transações modificarão o nó criando uma versão paralela.", "d) A primeira transação é abortada e a segunda assume."],
        correctAnswer: 1
      },
      {
        id: 17,
        text: "[17] O índice no Neo4j é uma estrutura de dados que melhora a velocidade das operações de busca. Qual comando Cypher é usado para criar um índice em uma propriedade específica de um nó?",
        options: ["a) MAKE INDEX ON (n:Pessoa.nome)", "b) CREATE INDEX FOR (n:Pessoa) ON (n.nome)", "c) ADD INDEX (n:Pessoa) -> (nome)", "d) BUILD INDEX Pessoa.nome"],
        correctAnswer: 1
      },
      {
        id: 18,
        text: "[18] O principal benefício de criar um índice em um banco de dados (como Neo4j) é:",
        options: ["a) Reduzir o tamanho do banco de dados no disco.", "b) Melhorar a velocidade de gravação (CREATE).", "c) Aumentar a velocidade das consultas de leitura (MATCH).", "d) Garantir a integridade dos relacionamentos."],
        correctAnswer: 2
      },
      {
        id: 19,
        text: "[19] Embora os índices acelerem a leitura, qual é a principal desvantagem de criar muitos índices em um banco de dados?",
        options: ["a) Eles impedem a criação de novos relacionamentos.", "b) Eles ocupam espaço de armazenamento adicional e podem lentificar as operações de gravação (CREATE, UPDATE, DELETE).", "c) Eles tornam as consultas MATCH mais lentas.", "d) Eles limitam o número de nós que podem ser criados."],
        correctAnswer: 1
      },
      {
        id: 20,
        text: "[20] Como você remove um índice existente no Neo4j?",
        options: ["a) DROP INDEX nome_do_indice", "b) REMOVE INDEX nome_do_indice", "c) DELETE INDEX nome_do_indice", "d) CLEAR INDEX nome_do_indice"],
        correctAnswer: 0
      },
      {
        id: 21,
        text: "[21] No Neo4j, toda vez que você cria uma restrição de unicidade (UNIQUE constraint) em uma propriedade, o banco de dados automaticamente:",
        options: ["a) Cria um backup daquele nó.", "b) Cria um índice nessa propriedade para garantir a eficiência da validação de unicidade.", "c) Bloqueia o nó para futuras atualizações.", "d) Exclui propriedades duplicadas existentes."],
        correctAnswer: 1
      }
    ]
  },
  {
    id: "v2",
    title: "Simulado 2 (V2)",
    description: "Questões do Simulado 2 (V2)",
    questions: [
      {
        id: 1,
        text: "[Índices] A implementação de um índice em uma tabela de dados sobre o atributo de pesquisa melhora o seu desempenho sempre tornando uniforme a distribuição dos dados armazenados em uma tabela, a fim de atender a todos os seus usuários em um mesmo tempo médio de resposta.",
        options: ["Falso", "Verdadeiro"],
        correctAnswer: 0
      },
      {
        id: 2,
        text: "[Índices] Supondo que uma view (visão em SQL) apresente todas as tuplas de sua tabela base, restringindo somente alguns dos atributos dessa tabela que NÃO são apresentados pela view. Nem sempre que a tabela base desta view for atualizada por uma instrução DML (Data Manipulation Language) INSERT ou UPDATE, esses dados serão apresentados pela view se acionada (consultada) logo em seguida.",
        options: ["Falso", "Verdadeiro"],
        correctAnswer: 1
      },
      {
        id: 3,
        text: "[Índices] O tuning de banco de dados é realizado quando se observa que as operações do banco de dados estão lentas, como na manipulação de dados para emissão de relatórios, geração de gráficos ou simplesmente no fornecimento de dados consultados do banco de dados",
        options: ["Falso", "Verdadeiro"],
        correctAnswer: 1
      },
      {
        id: 4,
        text: "[Controle de Acesso] O processo de AUDITORIA consiste em dizer o que um usuário do banco de dados pode fazer.",
        options: ["Falso", "Verdadeiro"],
        correctAnswer: 0
      },
      {
        id: 5,
        text: "[Visões] Conhecendo as características dos objetos denominados VISÕES (VIEW) em banco de dados se observa que, diferentemente de tabelas \"reais\", as visões NÃO armazenam novos dados fisicamente no Sistema Gerenciador de Banco de Dados e por isso não ocupam mais espaço específico em disco rígido para guardar os seus DADOS.",
        options: ["Falso", "Verdadeiro"],
        correctAnswer: 1
      },
      {
        id: 6,
        text: "[Visões] Acerca dos conceitos de otimização de consultas em SQL e as técnicas de análise de desempenho, julgue a afirmação sobre as visões em SQL (VIEW). \"Uma view materializada armazena apenas a consulta SQL que define e apresenta o resultado sempre atualizado de todas as operações de manipuilação de dados (DML) no Sistema Gerenciador de Banco de Dados (SGBD)\".",
        options: ["Falso", "Verdadeiro"],
        correctAnswer: 0
      },
      {
        id: 7,
        type: "text",
        text: "[Índices (index)] Complete a afirmação a seguir que aborda técnicas de pesquisa (consulta) eficiente sobre os dados armazenados em Sistemas Gerenciadores de Banco de Dados.\n\nNão utilize espaços em branco em sua resposta para que ela possa ser considerada correta.",
        phrase: "Uma função de _______ ideal distribui as chaves armazenadas uniformemente por todos os buckets, de forma que todos eles tenham o mesmo número de registros.",
        correctAnswer: "Hash"
      },
      {
        id: 8,
        type: "text",
        text: "[Índices (index)] Depois do estudo de Visões em SQL (View), complete a frase abaixo com uma das expressões indicando se a frase está informando uma vantagem ou uma desvantagem no uso de View no lugar de Tabela ou várias consultas (SELECTs).\n\nComplete EXATAMENTE com somente uma das expressões (VANTAGEM ou DESVANTAGEM), pois se o complemento que você colocar não for uma destas expressões a sua resposta será considerada INCORRETA.",
        phrase: "Ao criar uma View, se está ocultando linhas ou colunas da tabela base do banco de dados. => _______",
        correctAnswer: "VANTAGEM"
      },
      {
        id: 9,
        type: "text",
        text: "[Índices (index)] Informe somente a palavra reservada da Linguagem SQL, em Sistemas Gerenciadores de Banco de Dados (SGBD), que corresponde à instrução que remove o usuário e seus privilégios de acesso no SGBD.\n\nNão use nenhum espaço se deseja que sua resposta possa estar correta.",
        phrase: "_______ é a palavra reservada da instrução que remove o usuário e seus privilégios no SGBD.",
        correctAnswer: "DROP"
      },
      {
        id: 10,
        type: "text",
        text: "[Índices (index)] Logo após realizar algum ajuste nos privilégios do MySQL ou criar novas permissões, as sessões que estão em operação (usuários conectados por exemplo) não sofreram nenhuma alteração. Informe então no campo abaixo a exata instrução no MySQL que atualiza IMEDIATAMENTE as sessões de possíveis usuários que já estejam conectados neste Sistema Gerenciador de Banco de Dados (SGBD). Não use espaços em branco excessivos para informar a instrução necessária no SQL desse SGBD.",
        phrase: "Qual a instrução SQL solicitada: _______",
        correctAnswer: "FLUSH PRIVILEGES"
      },
      {
        id: 11,
        type: "text",
        text: "[Índices (index)] Reflita sobre a afirmação a seguir e complete somente com o nome desse tipo de recurso disponível nos Sistemas Gerenciadores de Banco de dados (SGBD) relacionais para o uso mais apropriado.\n\nNão coloque em sua resposta nenhum espaço em branco ou expressão no plural, caso queria que sua resposta possa estar correta.",
        phrase: "Diferente de tabelas reais, este recurso, denominado _______ em SQL, NÃO é um objeto físico do SGBD e por isso NÃO ocupa espaço adicional no disco rígido.",
        correctAnswer: "view"
      },
      {
        id: 12,
        type: "text",
        text: "[Índices (index)] Analise a instrução SQL a seguir e a complete respeitando a sintaxe correta desta linguagem de banco de dados.\n\nNão use caracteres com acento e nem espaços em branco. Porém, só coloque um único espaço em branco na separação entre palavras, se em sua solução existirem mais que uma palavra na expressão que você poderá escreve como solução correta desta instrução proposta. Lembre que só poderá existir algum espaço em branco separando palavras.",
        phrase: "CREATE _______ preco_idx ON TABLE produto(precoUnitario);",
        correctAnswer: "INDEX"
      },
      {
        id: 13,
        text: "[Controle de Acesso] O MySQL aceita a criação de vários perfis para usuários terem acessos adequados as suas responsabilidades na organização, possibilitando ao administrador fornecer privilégios coerentes para cada usuário.\n\nSelecione qual instrução corresponde a criação de PERFIS no Sistema Gerenciador de Banco de Dados MySQL.",
        options: [
          "grant",
          "create user",
          "revoke",
          "nenhum dos comandos relacionados."
        ],
        correctAnswer: 3
      },
      {
        id: 14,
        text: "[Controle de Acesso] Selecione a opção que NÃO corresponde a uma característica dos privilégios que podem ser fornecidos aos usuários de um Sistema Gerenciador de Banco de Dados Relacional (SGBDR) quando a opção WITH ADMIN OPTION estiver sendo usada para conceder o privilégio sobre um recurso do banco de dados.",
        options: [
          "Só pode ser fornecido para usuários e não para perfis (papéis) de usuários do banco de dados.",
          "Permite ao usuário que recebeu o privilégio repassar para outros usuários do sistema.",
          "Permite revogar o privilégio concedido a outro usuário sobre o recurso do banco de dados em questão.",
          "Torna possível alterar o privilégio de qualquer usuário que tenha algum privilégio sobre o recurso do banco de dados em questão."
        ],
        correctAnswer: 0
      },
      {
        id: 15,
        text: "[Visões (view)] Observando as características das visões (VIEW) em SQL NÃO é CORRETO afirmar que:",
        options: [
          "As visões (consultas) são armazenadas de forma persistente no Sistema Gerenciador de Banco de Dados (SGBD).",
          "As visões oferecem suporte para a execução de consultas avançadas que podem ser destinadas para a mineração de dados (Data Mining).",
          "As visões correspondem a um resumo do Sistema Gerenciador de Banco de Dados (SGBD) em suas consultas.",
          "As visões são livres das restrições do processamento de transações no SGBD."
        ],
        correctAnswer: 3
      },
      {
        id: 16,
        text: "[Índices (index)] Nem sempre a chave de procura, também chamada de chave de pesquisa, corresponde ao atributo que armazena as tuplas ordenadas fisicamente e nem é uma chave primária da tabela pesquisada.\n\nVocê como projetista de um banco de dados da empresa que tem a realidade indicada acima tomaria qual decisão para atender aos seus usuários mais eficientemente?",
        options: [
          "Orientaria o usuário a fazer pesquisa por outro atributo que fosse a chave primária ou que ordena fisicamente o arquivo de dados.",
          "Estabeleceria uma junção (join) entre a chave de pesquisa e a chave primária de uma tabela relacionada.",
          "Alteraria a ordenação de armazenamento físico das tuplas no arquivo de dados.",
          "Criaria um índice para o atributo da pesquisa."
        ],
        correctAnswer: 3
      },
      {
        id: 17,
        text: "[Índices (index)] Diante de uma possível situação que será criado um grande arquivo de índice, qual ou quais seriam as opções de solução para agilização no uso desse importante recurso de otimização (Índice) na execução de pesquisas (consultas SQL) em Sistemas Gerenciadores de Banco de Dados Relacionais.",
        options: [
          "Utilizar índices de níveis múltiplos.",
          "Utilizar uma função Hash ideal.",
          "Realizar busca binária sobre o índice mais externo de uma implementação de níveis múltiplos de índices.",
          "A criação de índice ESPARSO como índice primário."
        ],
        correctAnswer: [0, 1, 2, 3]
      },
      {
        id: 18,
        text: "[Índices (index)] Reflita sobre os esclarecimentos sobre o TUNING em processos de Banco de Dados Relacionais (BDR), e selecione somente as opções que estiverem corretas com este importante processo em um Projeto Físico de Banco de Dados.",
        options: [
          "A meta do tuning é aumentar a eficiência e a velocidade do BDR, adicionando mais recursos, como memória ou processadores.",
          "O tuning de BDR envolve uma análise aprofundada da infraestrutura de dados existente e dos processos de negócio de uma organização (empresa).",
          "O tuning de BDR envolve uma análise somente nas consultas (SELECTs) que recuperam dados do BDR.",
          "O objetivo dele é aumentar a eficiência e a velocidade do BDR, sem simplesmente adicionar mais recursos, como memória ou processadores."
        ],
        correctAnswer: [1, 3]
      },
      {
        id: 19,
        text: "[Controle de Acesso] O controle de acesso é relevante para a segurança de um Banco de Dados.\n\nAssim, observe qual ou quais das instruções está correta para criar o usuário sasuke no banco de dados MySQL e a(s) selecione.",
        options: [
          "CREATE USER 'sasuke'@'localhost' IDENTIFIED BY 'boladefogo';",
          "CREATE USER 'sasuke' IDENTIFY BY 'boladefogo';",
          "CREATE USER 'sasuke' IDENTIFIED 'boladefogo';",
          "CREATE USER 'sasuke'@'localhost' IDENTIFY 'boladefogo';"
        ],
        correctAnswer: [0]
      },
      {
        id: 20,
        text: "[Visões (view)] Suponha as tabelas base e a visão chamada VVV. ALUNO(nomeA,matricula,dtNasc) MATRICULA(idDisciplina,matricula,ano,nota) VVV(nomeA,matricula,idDisciplina,ano)\n\nCREATE VIEW VVV (nomeA,matricula,idDisciplina) AS SELECT a.nomeA,m.matricula, m.idDisciplina FROM ALUNO a JOIN MATRICULA m ON a.matricula = m.matricula;\n\nSelecione a opção(ões) correta(s) para a instrução DML abaixo: UPDATE VVV SET nomeA='Carlos' WHERE matricula=12329;",
        options: [
          "Instrução DML será executada porque a visão não possui nenhum agrupamento ou ordenação.",
          "Instrução não será executada porque nenhuma instrução DML pode ser efetuada sobre uma VISÃO em Banco de Dados.",
          "Instrução DML será executada sobre as tabelas base porque não usa o operador DISTINCT em seu SELECT.",
          "Instrução DML não será executada porque não preserva a chave das tabelas base envolvidas."
        ],
        correctAnswer: [3]
      }
    ]
  },
  {
    id: "v3",
    title: "Simulado 3 (V3)",
    description: "Questões do Simulado 3 (V3) (38 questões)",
    questions: [
      {
        id: 1,
        text: "[Otimização em Consultas SQL] O objetivo da Otimização de Consultas SQL é aumentar a eficiência e a eficácia dos processos, garantindo que as operações no banco de dados relacional sejam eficazes e processadas no tempo adequado aos recursos disponíveis no computador servidor do banco de dados (SGBD).",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 0
      },
      {
        id: 2,
        text: "[Otimização em Consultas SQL] As consultas SQL (SELECT) mais simples, SEM as cláusulas WHERE, GROUP BY, JOINs e ORDER BY são mais rápidas porque NÃO precisam usar memória para recuperar os dados da tabela de origem antes de apresentar os resultados recuperados para o usuário visualizá-los.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 1
      },
      {
        id: 3,
        text: "[Otimização em Consultas SQL] Aprecie as instruções SQL abaixo e selecione a opção mais correta sobre o desempenho de cada consulta, supondo que CADA tabela possua 100 mil tuplas?\n-- PRIMEIRA\nSELECT e.nome, p.dsProfissao\n  FROM EMPREGADO e, PROFISSAO p\n WHERE e.idProfissao = p.idProfissao\n    AND p.dsProfissao = 'Analista de Sistemas';\n-- SEGUNDA\nSELECT e.nome, p.dsProfissao\n  FROM EMPREGADO e, PROFISSAO p\n WHERE p.dsProfissao = 'Analista de Sistemas'\n    AND e.idProfissao = p.idProfissao;",
        options: [
          "As duas consultas do enunciado têm o mesmo desempenho na execução.",
          "A primeira consulta tem melhor desempenho que a segunda consulta proposta no enunciado.",
          "A segunda consulta tem melhor desempenho que a primeira do enunciado.",
          "A comparação de desempenho não é coerente porque as duas consultas não são equivalentes."
        ],
        correctAnswer: 1
      },
      {
        id: 4,
        text: "[Otimização em Consultas SQL] Encontrar a consulta mais eficiente a ser executada é responsabilidade de qual componente do Sistema Gerenciador de Banco de Dados Relacional.",
        options: [
          "Otimizador",
          "Avaliador",
          "Analisador sintático e tradutor",
          "Modelagem de dados"
        ],
        correctAnswer: 0
      },
      {
        id: 5,
        text: "[Otimização em Consultas SQL] Indique qual ou quais das afirmações NÃO correspondem a ação do processo de OTIMIZAÇÃO para realização de consultas nos Sistemas Gerenciadores Bancos de Dados Relacionais (SGBDR)?",
        options: [
          "Selecionar uma estratégia detalhada para o processamento da consulta.",
          "Encontrar as expressões equivalentes a álgebra relacional desejada, onde principalmente diminua o acesso a disco.",
          "Estimar os custos dos planos de avaliação para posterior utilização.",
          "Compilar a instrução SQL."
        ],
        correctAnswer: [3]
      },
      {
        id: 6,
        text: "[Otimização em Consultas SQL] Selecione a opção ou opções que indicam qual a função do Otimizador em um Sistema Gerenciador de Banco de Dados no processamento de consultas?",
        options: [
          "Propor um plano de avaliação da consulta que gere o mesmo resultado da instrução fornecida pelo usuário.",
          "Traduzir da linguagem de alto nível do BD para expressões que podem ser implementadas no nível físico do sistema de arquivo.",
          "Encontrar uma maneira menos onerosa de gerar o resultado desejado de uma pesquisa solicitada pelo usuário.",
          "Varrer arquivos de dados que estão ordenados procurando os dados que serão apresentados."
        ],
        correctAnswer: [0, 2]
      },
      {
        id: 7,
        text: "[Tecnologias de Banco de Dados] Qual modelo de banco de dados permite que a estrutura de dados armazenada reflita diretamente as classes e objetos de uma linguagem de programação orientada a objetos (como Java ou C++), suportando herança e polimorfismo de forma nativa?",
        options: [
          "Banco de Dados Temporal",
          "Banco de Dados Orientado a Objetos",
          "Banco de Dados Ativo",
          "Banco de Dados Dedutivo"
        ],
        correctAnswer: 1
      },
      {
        id: 8,
        text: "[Tecnologias de Banco de Dados] A principal característica de um Banco de Dados Distribuído é:",
        options: [
          "O armazenamento de dados exclusivamente em formato de texto.",
          "A centralização física de todos os dados em um único servidor de alta potência.",
          "O armazenamento de dados em múltiplos locais físicos conectados por rede, aparecendo para o usuário como um sistema único lógico.",
          "A execução de regras baseadas em inferência lógica."
        ],
        correctAnswer: 2
      },
      {
        id: 9,
        text: "[Tecnologias de Banco de Dados] Qual tecnologia de banco de dados é projetada especificamente para operar de forma eficiente em cenários onde a conectividade de rede é instável ou intermitente, utilizando técnicas de sincronização assíncrona?",
        options: [
          "Bancos de Dados Geográficos",
          "Bancos de Dados Paralelos",
          "Bancos de Dados Multimídia",
          "Bancos de Dados Móveis"
        ],
        correctAnswer: 3
      },
      {
        id: 10,
        text: "[Tecnologias de Banco de Dados] Em um sistema de controle de frotas, é necessário realizar consultas SQL que retornem \"quais veículos estão em um raio de 5km de um determinado endereço\". Qual banco de dados é especialista em tratar esse tipo de dado?",
        options: [
          "Banco de Dados Textual",
          "Banco de Dados Geográfico",
          "Banco de Dados Dedutivo",
          "Banco de Dados em Colunas"
        ],
        correctAnswer: 1
      },
      {
        id: 11,
        text: "[Tecnologias de Banco de Dados] Quando uma aplicação exige motores de busca avançados capazes de realizar pesquisas fonéticas, buscar por sinônimos e indexar gigabytes de documentos em formato de texto livre, a melhor escolha tecnológica é:",
        options: [
          "Banco de Dados Textual",
          "Banco de Dados Temporal",
          "Banco de Dados Relacional padrão",
          "Base de Dados das Coisas (DoT)"
        ],
        correctAnswer: 0
      },
      {
        id: 12,
        text: "[Tecnologias de Banco de Dados] O gerenciamento de dados que incluem fluxos (streams) contínuos, onde a entrega da informação possui restrições de tempo real (como em vídeos ou áudio sob demanda), é um desafio resolvido pelos:",
        options: [
          "Bancos de Dados Autônomos",
          "Bancos de Dados Dedutivos",
          "Bancos de Dados Multimídia",
          "Bancos de Dados Semiestruturados"
        ],
        correctAnswer: 2
      },
      {
        id: 13,
        text: "[Tecnologias de Banco de Dados] O objetivo principal de um Banco de Dados Paralelo é:",
        options: [
          "Distribuir dados em diferentes países para fins de redundância.",
          "Melhorar o desempenho processando múltiplas partes de uma mesma consulta simultaneamente em diferentes processadores.",
          "Inferir novas informações a partir de dados existentes.",
          "Sincronizar dados com dispositivos móveis offline."
        ],
        correctAnswer: 1
      },
      {
        id: 14,
        text: "[Tecnologias de Banco de Dados] Qual tipo de banco de dados permite responder nativamente a consultas do tipo \"Qual era o valor do produto X no dia 15 de março do ano passado, independentemente das alterações feitas depois disso\"?",
        options: [
          "Banco de Dados Temporal",
          "Banco de Dados Ativo",
          "Banco de Dados Geográfico",
          "Banco de Dados em Colunas"
        ],
        correctAnswer: 0
      },
      {
        id: 15,
        text: "[Tecnologias de Banco de Dados] Um banco de dados que utiliza inteligência artificial para realizar o tuning automático de performance e aplicar correções de segurança sem necessidade de interrupção (downtime) ou ação de um DBA é classificado como:",
        options: [
          "Dedutivo",
          "Autônomo (Auto-gerenciado)",
          "Ativo",
          "Semiestruturado"
        ],
        correctAnswer: 1
      },
      {
        id: 16,
        text: "[Tecnologias de Banco de Dados] Se o banco de dados armazena os fatos \"João é pai de Maria\" e \"Maria é mãe de José\", e possui uma regra lógica que infere que \"o pai de um progenitor é um avô\", esse sistema é um exemplo de Banco de Dados:",
        options: [
          "Orientado a Objetos",
          "Distribuído",
          "Ativo",
          "Dedutivo"
        ],
        correctAnswer: 3
      },
      {
        id: 17,
        text: "[Tecnologias de Banco de Dados] O paradigma ECA (Evento-Condição-Ação) é a base de funcionamento de qual tipo de banco de dados, que é capaz de reagir automaticamente a mudanças de estado sem a necessidade de intervenção explícita da aplicação cliente?",
        options: [
          "Bancos de Dados Temporais",
          "Bancos de Dados Dedutivos",
          "Bancos de Dados Ativos",
          "Bancos de Dados Multimídia"
        ],
        correctAnswer: 2
      },
      {
        id: 18,
        text: "[Tecnologias de Banco de Dados] Qual o principal motivador que leva empresas a adotarem Bancos de Dados NoSQL em detrimento aos SGBDRs tradicionais em aplicações modernas de internet?",
        options: [
          "A necessidade de aplicar as regras de normalização de forma mais rígida.",
          "A obrigatoriedade do uso de linguagem SQL pura para todas as transações.",
          "A flexibilidade de esquema (schema-less) e a facilidade de escalabilidade horizontal.",
          "A criação de tabelas virtuais baseadas em herança de classes."
        ],
        correctAnswer: 2
      },
      {
        id: 19,
        text: "[Tecnologias de Banco de Dados] Em ambientes de Data Warehouse onde é necessário calcular a \"soma total de vendas do mês\" analisando milhões de registros, qual formato de armazenamento físico de banco de dados oferece o melhor desempenho de leitura (I/O) ignorando atributos desnecessários da tabela?",
        options: [
          "Banco de Dados em Colunas",
          "Banco de Dados Orientado a Objetos",
          "Banco de Dados Móvel",
          "Banco de Dados em Grafos"
        ],
        correctAnswer: 0
      },
      {
        id: 20,
        text: "[Tecnologias de Banco de Dados] Tecnologias de armazenamento que operam de forma nativa com arquivos cujos esquemas são definidos no próprio dado por meio de tags ou chaves (como o formato JSON ou XML) são denominadas Bancos de Dados:",
        options: [
          "Relacionais Normatizados",
          "Geográficos",
          "Semiestruturados",
          "Baseados em Tuplas"
        ],
        correctAnswer: 2
      },
      {
        id: 21,
        text: "[Tecnologias de Banco de Dados] A arquitetura de banco de dados projetada especificamente para ingerir, processar e analisar volumes massivos de dados contínuos gerados por sensores e dispositivos inteligentes conectados (Internet das Coisas) é conhecida como:",
        options: [
          "Database of Things (DoT)",
          "Base de Conhecimento",
          "Objeto-Relacional",
          "Banco de Dados Textual"
        ],
        correctAnswer: 0
      },
      {
        id: 22,
        text: "[Tecnologias de Banco de Dados] Em sistemas especialistas, a camada que armazena informações estruturadas não apenas como dados isolados, mas através de ontologias, grafos semânticos e representação complexa para embasar a tomada de decisão da IA, é chamada de:",
        options: [
          "Banco de Dados Multimídia",
          "Banco de Dados de Conhecimento (Knowledge Database)",
          "Banco de Dados em Colunas",
          "Banco de Dados Móvel"
        ],
        correctAnswer: 1
      },
      {
        id: 23,
        text: "[Programação Procedural no Servidor de Banco de Dados] Os Sistemas Gerenciadores de Banco de Dados Relacionais (SGBDR) não possuem muitos recursos de programação procedural, dividindo a responsabilidade de implementações coerentes com as aplicações que utilizarão seus recursos para armazenar os dados.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 1
      },
      {
        id: 24,
        text: "[Programação Procedural no Servidor de Banco de Dados] A possibilidade da programação procedural nos Sistemas Gerenciadores de Banco de Dados (SGBD) enriquecem e flexibilizam a sua utilização de forma muito interessante para a proteção dos dados e das regras de negócios importantes para manter a integridade no SGBD. Diante desse potencial, a linguagem procedural (PLProcedural Languange) de cada SGBD possibilita invocar explicitamente um trigger que garanta as regras de negócios coerentes a proteção dos dados.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 1
      },
      {
        id: 25,
        text: "[Programação Procedural no Servidor de Banco de Dados] Imagine uma situação em que a criação de restrições de consistência e validade, que não possam ser implementadas com constraints, precisem ser garantidas pelo Sistema Gerenciador de Banco de Dados (SGBD) para assegurar o que estará sendo armazenado envolvendo algumas tabelas. Selecione qual seria o melhor recurso procedural do SGBD para garantir essa implementação.",
        options: [
          "Stored Procedure",
          "Constraint Unique",
          "Function",
          "Trigger"
        ],
        correctAnswer: 3
      },
      {
        id: 26,
        text: "[Programação Procedural no Servidor de Banco de Dados] A elaboração de um TRIGGER possui características específicas a serem implementadas no servidor de banco de dados, NÃO sendo correto afirmar o que? Selecione a afirmação que está INCORRETA para o recurso de TRIGGER nos Sistemas Gerenciadores de Banco de Dados (SGBD).",
        options: [
          "O trigger deve ser declarado como uma function para trabalhar com parâmetros e retornar seu resultado.",
          "O trigger é armazenado no banco de dados e pode ser composto de instruções em SQL e da linguagem procedural do SGBD.",
          "O gatilho (trigger) pode referenciar variáveis especiais com os identificadores de correlação NEW e OLD.",
          "Existem triggers especificas para trabalharem com transações envolvendo DML e DDL do SGBD."
        ],
        correctAnswer: 0
      },
      {
        id: 27,
        text: "[Programação Procedural no Servidor de Banco de Dados] SQL é uma linguagem de consulta estruturada, um padrão de gerenciamento de dados que interage com os principais bancos de dados baseados no modelo relacional. Em bancos de dados Cliente/Servidor, o recurso trigger permite executar tarefas relacionadas com validações, consistência de dados, restrições de acesso e rotinas de segurança, e que utiliza um bloco de códigos SQL. Nesse caso, os comandos que disparam um trigger podem ser:",
        options: [
          "DROP, ALTER e REVOKE",
          "UPDATE, DROP e ALTER",
          "DELETE, INSERT e UPDATE",
          "REVOKE, DELETE e INSERT"
        ],
        correctAnswer: 2
      },
      {
        id: 28,
        text: "[Programação Procedural no Servidor de Banco de Dados] A programação procedural é uma Linguagem Estruturada em blocos, sendo o bloco um elemento fundamental para se escrever um código procedural em Stored Procedure. Neste tipo de programação no servidor de banco de dados um bloco é delimitado por quais palavras reservadas, selecione a opção correta.",
        options: [
          "BEGIN END;",
          "START STOP;",
          "OPEN CLOSE;",
          "DECLARE EXCEPTION."
        ],
        correctAnswer: 0
      },
      {
        id: 29,
        text: "[Programação Procedural no Servidor de Banco de Dados] Analise as instruções a seguir e selecione as afirmações corretas.\nCREATE TRIGGER Acessos AFTER LOGON ON DATABASE\n BEGIN\nINSERT INTO dadosAcesso VALUES (USER, 'Acesso');\n END;",
        options: [
          "Implementa um Stored Procedure que insere dados na estrutura dadosAcesso.",
          "Implementa um gatilho que será disparado depois da conexão com uma base de dados.",
          "Realiza uma operação implícita mediante um evento na base de dados.",
          "Implementa um gatilho que será disparado antes da conexão com uma base de dados."
        ],
        correctAnswer: [1, 2]
      },
      {
        id: 30,
        text: "[Programação Procedural no Servidor de Banco de Dados] Considere no MySQL a existência do procedimento VERIFICAVOTO, que recebe dois parâmetros: idCandidato e nroVotos. Foi criado o trigger TRGVOTO na tabela CANDIDATO que é acionado antes da operação de INSERT e chama esse procedimento para executar a lógica de negócios com os novos idCandidato e número de votos como parâmetros.\nCREATE TRIGGER TRGVOTO x ON CANDIDATO FOR EACH ROW\nBEGIN\n  VERIFICAVOTO( y );\nEND;\nIndique a opção correta que preencheria as lacunas indicadas como x e y acima.",
        options: [
          "ABOVE - new idCandidato, new nroVotos",
          "BEFORE - :new.idCandidato, :new.nroVotos",
          "BEFORE - new.idCandidato, new.nroVotos",
          "AFTER - :new.idCandidato, :new.nroVotos"
        ],
        correctAnswer: 2
      },
      {
        id: 31,
        text: "[Programação Procedural no Servidor de Banco de Dados] A Programação Procedural em um servidor de banco de dados promove algumas vantagens para o seu funcionamento coerente. Selecione somente as vantagens para o processamento do Servidor do Sistema Gerenciador de Banco de Dados (SGBD) que utiliza a Programação Procedural.",
        options: [
          "Suporte integral da Linguagem SQL utilizada pelo SGBD.",
          "Definição de regras de negócio não abrangidas pelo projeto relacional no SGBD.",
          "Melhorar performance do SGBD.",
          "Programação procedural integrada com o SGBD."
        ],
        correctAnswer: [1, 2, 3]
      },
      {
        id: 32,
        text: "[Programação Procedural no Servidor de Banco de Dados] Num comando de criação de um gatilho (trigger) no MySQL, nas recentes edições, há um conjunto de elementos sintáticos que podem ser utilizados para determinar quando os procedimentos devem ser acionados e quais são esses procedimentos. As possíveis combinações de \"quando x procedimento\" válidas para triggers de transações são:",
        options: [
          "CREATION/REMOTION combinados com READ/WRITE",
          "AFTER/BEFORE combinados com DELETE/INSERT/UPDATE",
          "IN/OUT combinados com CREATION/REMOTION",
          "INIT/END combinados com INPUT/OUTPUT"
        ],
        correctAnswer: 1
      },
      {
        id: 33,
        text: "[Programação Procedural no Servidor de Banco de Dados] Em programação procedural em banco de dados podemos utilizar de processamento condicional no MySQL (versão de referência 8.0). Assinale a alternativa que esteja escrita de forma correta.",
        options: [
          "IF (contador > 1) THEN SET NEW.quantidade = NULL; ENDIF;",
          "IF contador > 1 THEN SET NEW.quantidade = NULL; END IF;",
          "IF (contador > 1) SET NEW.quantidade = NULL; END IF;",
          "IF contador > 1 SET NEW.quantidade = NULL; ENDIF;"
        ],
        correctAnswer: 1
      },
      {
        id: 34,
        type: "text",
        text: "[Programação Procedural no Servidor de Banco de Dados] A utilização de IDENTIFICADORES DE CORRELAÇÃO na implementação de Triggers no Sistema Gerenciador de Banco de Dados (SGBD) possibilita a elaboração de códigos mais eficientes por permitir manipular dados em momentos diferentes aos seus processamentos. Esses IDENTIFICADORES são tratados pelo compilador do SGBD como registros, mas realmente não são. Diante de suas características, complete a frase a seguir escrevendo SOMENTE o IDENTIFICADOR mais correto que permite utilizar os valores anteriores a uma remoção realizada por uma Trigger:",
        phrase: "O Identificador de Correlação dos SGBDs que permite a utilização de dados anteriores a um remoção em uma trigger é: _______.",
        correctAnswer: "old"
      },
      {
        id: 35,
        type: "text",
        text: "[Programação Procedural no Servidor de Banco de Dados] A programação em servidores de banco de dados pode acontece de maneira procedural, envolvendo codificações específicas as necessidades existentes e possíveis por tal programação. Complete a afirmação abaixo, respeitando a grafia correta no SINGULAR e em INGLÊS, de qual recurso de programação é possível nestes servidores. Este recurso tem as seguintes características: programado de forma procedural, pode receber parâmetros, só é acionado (executado) explicitamente.",
        phrase: "Além das functions, os servidores de Banco de Dados também podem ser programados por _______.",
        correctAnswer: "stored procedure"
      },
      {
        id: 36,
        type: "text",
        text: "[Programação Procedural no Servidor de Banco de Dados] Preencha a lacuna de forma coerente com a frase a seguir que aborda um recurso interessante da programação procedural nos Sistemas Gerenciadores de Banco de Dados (SGBD). Esse recurso envolve um conjunto ativo de registros (tuplas) retornados por uma consulta (SELECT) para a memória e não para a tela do usuário.",
        phrase: "Um _______ lida com uma área de contexto na memória que recebeu dado(s) proveniente(s) de uma instrução SQL.",
        correctAnswer: "cursor"
      },
      {
        id: 37,
        type: "text",
        text: "[Programação Procedural no Servidor de Banco de Dados] É um tipo especial de procedimento armazenado, que é executado sempre que há uma tentativa de modificar os dados de uma tabela que é protegida por ele. Qual o nome desse recurso de programação do servidor de banco de dados? Informe o seu nome no singular e sem nenhum espaço em branco, completando a frase corretamente.",
        phrase: "Esse tipo de recurso de programação do servidor de banco de dados é chamado de _______.",
        correctAnswer: "trigger"
      },
      {
        id: 38,
        type: "text",
        text: "[Programação Procedural no Servidor de Banco de Dados] Considerando a linguagem procedural do MySQL, em uma procedure ou function, a forma de declarar a variável 'cadastro' que representa um registro com todos os atributos da tabela Empregado seria? Complete a instrução para criar cadastro com o mesmo tipo de toda tupla de Empregado, sem usar nenhum espaço.",
        phrase: "cadastro Empregado_______;",
        correctAnswer: "%ROWTYPE"
      }
    ]
  },
  {
    id: "v4",
    title: "Simulado 4 (V4)",
    description: "Questões do Simulado 4 (V4) (27 questões)",
    questions: [
      {
        id: 1,
        text: "[Programação Procedural no Servidor de Banco de Dados] Os Sistemas Gerenciadores de Banco de Dados Relacionais (SGBDR) não possuem muitos recursos de programação procedural, dividindo a responsabilidade de implementações coerentes com as aplicações que utilizarão seus recursos para armazenar os dados.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 1
      },
      {
        id: 2,
        text: "[Programação Procedural no Servidor de Banco de Dados] A possibilidade da programação procedural nos Sistemas Gerenciadores de Banco de Dados (SGBD) enriquecem e flexibilizam a sua utilização de forma muito interessante para a proteção dos dados e das regras de negócios importantes para manter a integridade no SGBD.\n\nDiante desse potencial, a linguagem procedural (PL - Procedural Languange) de cada SGBD possibilita invocar explicitamente um trigger que garanta as regras de negócios coerentes a proteção dos dados.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 1
      },
      {
        id: 3,
        text: "[Programação Procedural no Servidor de Banco de Dados] Imagine uma situação em que a criação de restrições de consistência e validade, que não possam ser implementadas com constraints, precisem ser garantidas pelo Sistema Gerenciador de Banco de Dados (SGBD) para assegurar o que estará sendo armazenado envolvendo algumas tabelas.\n\nSelecione qual seria o melhor recurso procedural do SGBD para garantir essa implementação.",
        options: [
          "Stored Procedure",
          "Constraint Unique",
          "Function",
          "Trigger"
        ],
        correctAnswer: 3
      },
      {
        id: 4,
        text: "[Programação Procedural no Servidor de Banco de Dados] A elaboração de um TRIGGER possui características específicas a serem implementadas no servidor de banco de dados, NÃO sendo correto afirmar o que?\n\nSelecione a afirmação que está INCORRETA para o recurso de TRIGGER nos Sistemas Gerenciadores de Banco de Dados (SGBD).",
        options: [
          "O trigger deve ser declarado como uma function para trabalhar com parâmetros e retornar seu resultado.",
          "O trigger é armazenado no banco de dados e pode ser composto de instruções em SQL e da linguagem procedural do SGBD.",
          "O gatilho (trigger) pode referenciar variáveis especiais com os identificadores de correlação NEW e OLD.",
          "Existem triggers especificas para trabalharem com transações envolvendo DML e DDL do SGBD."
        ],
        correctAnswer: 0
      },
      {
        id: 5,
        text: "[Programação Procedural no Servidor de Banco de Dados] SQL é uma linguagem de consulta estruturada, um padrão de gerenciamento de dados que interage com os principais bancos de dados baseados no modelo relacional.\n\nEm bancos de dados Cliente/Servidor, o recurso trigger permite executar tarefas relacionadas com validações, consistência de dados, restrições de acesso e rotinas de segurança, e que utiliza um bloco de códigos SQL.\n\nNesse caso, os comandos que disparam um trigger podem ser:",
        options: [
          "DROP, ALTER e REVOKE",
          "UPDATE, DROP e ALTER",
          "DELETE, INSERT e UPDATE",
          "REVOKE, DELETE e INSERT"
        ],
        correctAnswer: 2
      },
      {
        id: 6,
        text: "[Programação Procedural no Servidor de Banco de Dados] A programação procedural é uma Linguagem Estruturada em blocos, sendo o bloco um elemento fundamental para se escrever um código procedural em Stored Procedure.\n\nNeste tipo de programação no servidor de banco de dados um bloco é delimitado por quais palavras reservadas, selecione a opção correta.",
        options: [
          "BEGIN END;",
          "START STOP;",
          "OPEN CLOSE;",
          "DECLARE EXCEPTION."
        ],
        correctAnswer: 0
      },
      {
        id: 7,
        text: "[Programação Procedural no Servidor de Banco de Dados] Analise as instruções a seguir e selecione as afirmações corretas.\nCREATE TRIGGER Acessos AFTER LOGON ON DATABASE\n BEGIN\n    INSERT INTO dadosAcesso VALUES (USER, 'Acesso');\n END;",
        options: [
          "Implementa um Stored Procedure que insere dados na estrutura dadosAcesso.",
          "Implementa um gatilho que será disparado depois da conexão com uma base de dados.",
          "Realiza uma operação implícita mediante um evento na base de dados.",
          "Implementa um gatilho que será disparado antes da conexão com uma base de dados."
        ],
        correctAnswer: [1, 2]
      },
      {
        id: 8,
        text: "[Programação Procedural no Servidor de Banco de Dados] Considere no MySQL a existência do procedimento VERIFICAVOTO, que recebe dois parâmetros: idCandidato e nroVotos. Foi criado o trigger TRGVOTO na tabela CANDIDATO que é acionado antes da operação de INSERT e chama esse procedimento para executar a lógica de negócios com os novos idCandidato e número de votos como parâmetros.\nCREATE TRIGGER TRGVOTO x ON CANDIDATO FOR EACH ROW\nBEGIN\n  VERIFICAVOTO( y );\nEND;\nIndique a opção correta que preencheria as lacunas indicadas como x e y acima.",
        options: [
          "ABOVE - new idCandidato, new nroVotos",
          "BEFORE - :new.idCandidato, :new.nroVotos",
          "BEFORE - new.idCandidato, new.nroVotos",
          "AFTER - :new.idCandidato, :new.nroVotos"
        ],
        correctAnswer: 2
      },
      {
        id: 9,
        text: "[Programação Procedural no Servidor de Banco de Dados] A Programação Procedural em um servidor de banco de dados promove algumas vantagens para o seu funcionamento coerente.\n\nSelecione somente as vantagens para o processamento do Servidor do Sistema Gerenciador de Banco de Dados (SGBD) que utiliza a Programação Procedural.",
        options: [
          "Suporte integral da Linguagem SQL utilizada pelo SGBD.",
          "Definição de regras de negócio não abrangidas pelo projeto relacional no SGBD.",
          "Melhorar performance do SGBD.",
          "Programação procedural integrada com o SGBD."
        ],
        correctAnswer: [0, 1, 3]
      },
      {
        id: 10,
        text: "[Programação Procedural no Servidor de Banco de Dados] Num comando de criação de um gatilho (trigger) no MySQL, nas recentes edições, há um conjunto de elementos sintáticos que podem ser utilizados para determinar quando os procedimentos devem ser acionados e quais são esses procedimentos. As possíveis combinações de \"quando x procedimento\" válidas para triggers de transações são:",
        options: [
          "CREATION/REMOTION combinados com READ/WRITE",
          "AFTER/BEFORE combinados com DELETE/INSERT/UPDATE",
          "IN/OUT combinados com CREATION/REMOTION",
          "INIT/END combinados com INPUT/OUTPUT"
        ],
        correctAnswer: [1]
      },
      {
        id: 11,
        text: "[Programação Procedural no Servidor de Banco de Dados] Em programação procedural em banco de dados podemos utilizar de processamento condicional no MySQL (versão de referência 8.0). Assinale uma ou mais alternativas que estejam escritas de forma correta realmente.",
        options: [
          "IF (contador > 1) THEN SET NEW.quantidade = NULL; ENDIF;",
          "IF contador > 1 THEN SET NEW.quantidade = NULL; END IF;",
          "IF (contador > 1) SET NEW.quantidade = NULL; END IF;",
          "IF contador > 1 SET NEW.quantidade = NULL; ENDIF;"
        ],
        correctAnswer: [1]
      },
      {
        id: 12,
        type: "text",
        text: "[Programação Procedural no Servidor de Banco de Dados] A utilização de IDENTIFICADORES DE CORRELAÇÃO na implementação de Triggers no Sistema Gerenciador de Banco de Dados (SGBD) possibilita a elaboração de códigos mais eficientes por permitir manipular dados em momentos diferentes aos seus processamentos.\n\nEsses IDENTIFICADORES são tratados pelo compilador do SGBD como registros, mas realmente não são. Diante de suas características, complete a instrução a seguir escrevendo SOMENTE o IDENTIFICADOR mais correto que permite utilizar os valores anteriores a uma remoção realizada por uma Trigger.",
        phrase: "O Identificador de Correlação dos SGBDs que permite a utilização de dados anteriores a um remoção em uma trigger é: _______.",
        correctAnswer: "old"
      },
      {
        id: 13,
        type: "text",
        text: "[Programação Procedural no Servidor de Banco de Dados] A programação em servidores de banco de dados pode acontecer de maneira procedural, envolvendo codificações específicas às necessidades existentes e possíveis por tal programação. Complete a afirmação abaixo, respeitando a grafia correta no SINGULAR e em INGLÊS, de qual recurso de programação é possível nestes servidores. Este recurso tem as seguintes características:\n- programado de forma procedural\n- pode receber parâmetros\n- só é acionado (executado) explicitamente.",
        phrase: "Além das functions, os servidores de Banco de Dados também podem ser programados por _______.",
        correctAnswer: "stored procedure"
      },
      {
        id: 14,
        type: "text",
        text: "[Programação Procedural no Servidor de Banco de Dados] Preencha a lacuna de forma coerente com a frase a seguir que aborda um recurso interessante da programação procedural nos Sistemas Gerenciadores de Banco de Dados (SGBD). Esse recurso envolve um conjunto ativo de registros (tuplas) retornados por uma consulta (SELECT) para a memória e não para a tela do usuário.\n\nPara sua resposta ser considerada correta ela deverá estar respeitando todas as regras de sintaxe e de semântica da língua portuguesa, caso contrário estará incorreta.",
        phrase: "Um _______ lida com uma área de contexto na memória que recebeu dado(s) proveniente(s) de uma instrução SQL.",
        correctAnswer: "cursor"
      },
      {
        id: 15,
        type: "text",
        text: "[Programação Procedural no Servidor de Banco de Dados] É um tipo especial de procedimento armazenado, que é executado sempre que há uma tentativa de modificar os dados de uma tabela que é protegida por ele. Qual o nome desse recurso de programação do servidor de banco de dados? Informe o seu nome no singular e sem nenhum espaço em branco, completando a frase corretamente.",
        phrase: "Esse tipo de recurso de programação do servidor de banco de dados é chamado de _______.",
        correctAnswer: "trigger"
      },
      {
        id: 16,
        type: "text",
        text: "[Programação Procedural no Servidor de Banco de Dados] Considerando a linguagem procedural do MySQL, em uma procedure ou function, a forma de declarar a variável 'cadastro' que representa um registro com todos os atributos da tabela Empregado seria? Complete a instrução para criar cadastro com o mesmo tipo de toda tupla de Empregado, sem usar nenhum espaço.",
        phrase: "cadastro Empregado_______;",
        correctAnswer: "%ROWTYPE"
      },
      {
        id: 17,
        text: "[Projeto Físico de Banco de Dados Relacional] Um conceito importante na área de Banco de Dados é o de Mapa de Acesso Lógico, chamado de MAL. Esse MAL corresponde ao instrumento em que o desenvolvedor especifica como as funções do sistema irão acessar a Modelagem dos Dados elaborada no Banco de Dados. Além de registrar informações sobre a quantidade de entidades, o MAL também pode apresentar dados sobre os relacionamentos, tipos dos atributos e até diagramas como Diagrama Lógico de Dados para o administrador do banco de dados averiguar a proposta a ser implementada.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 1
      },
      {
        id: 18,
        text: "[Projeto Físico de Banco de Dados Relacional] Instrumento interessante na área de Banco de Dados, o Mapa de Acesso Lógico, chamado de MAL, mas que deveria ser conhecido de BOM, pelo que permite ser realizado com mais consciência sobre as Bases de Dados.\n\nApesar de sua importância, vem sendo relegado por várias organizações, permitindo ao desenvolvedor especificar como as funções do sistema irão acessar a implementação proposta pela Modelagem de Dados, além de acompanhar registros dos dados de diferentes acessos, dados sobre a periodicidade desses acessos e execuções, qual o tipo de processamento a se executado entre outras informações.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 0
      },
      {
        id: 19,
        type: "text",
        text: "[Projeto Físico de Banco de Dados Relacional] Complete a frase a seguir com uma única expressão (sem espaços) no singular que a torne correta, envolvendo as características indicadas abaixo:\n\n+ Organiza a parte física realmente;\n+ Corresponde à organização lógica dos dados armazenados;\n+ Representam os recursos de armazenamento usados pelo Banco de Dados.",
        phrase: "O projeto _______ de banco de dados se preocupa com a implementação da modelagem mais eficiente em sua execução e, consequentemente, no seu melhor uso.",
        correctAnswer: "físico"
      },
      {
        id: 20,
        type: "text",
        text: "[Projeto Físico de Banco de Dados Relacional] Observando a estrutura lógica de um banco de dados relacional, por exemplo o Oracle, que organiza sua estrutura de implementação física, escreva o NOME DO RECURSO em português correto, sem usar nenhum espaço em branco em sua resposta, que:\n\n+ Corresponde à menor unidade física transportável entre arquivos de dados e a memória do computador;\n+ É formado por Cabeçalho, Espaço Livre e Dados.",
        phrase: "O _______ é a menor estrutura de armazenamento do Banco de Dados.",
        correctAnswer: "bloco"
      },
      {
        id: 21,
        text: "[Projeto Físico de Banco de Dados Relacional] Selecione qual opção, ou opções, NÃO corresponde(m) a recurso FÍSICO existente na implementação em uma máquina (equipamento servidor) para o Sistema Gerenciador de Banco de Dados Relacional (SGBDR) que tem boa organização, como Oracle, MySQL entre outros, para ser ágil e eficiente no processamento solicitado por seus diferentes tipos de usuários.",
        options: [
          "Tablespace",
          "Database",
          "Datafile",
          "Segment"
        ],
        correctAnswer: 2
      },
      {
        id: 22,
        text: "[Projeto Físico de Banco de Dados Relacional] Diante das características relacionadas a seguir, selecione a opção que seja totalmente correspondente a estas características entre as disponíveis.\n\n+ Isolar informações para identificar a tabela ou tabelas em foco;\n+ Verificar volumes e particularidades de acesso, analisando a modelagem para identificar objetos do Banco de Dados (BD) que serão mais críticos no uso do BD;\n+ Quantidade de usuários concorrentes.",
        options: [
          "Relatório de Apoio do Projeto Físico",
          "Mapa de Acesso Lógico (MAL)",
          "Modelo Lógico de Dados",
          "Modelagem do Banco de Dados"
        ],
        correctAnswer: 0
      },
      {
        id: 23,
        text: "[Projeto Físico de Banco de Dados Relacional] Selecione qual o nome da estrutura lógica que organiza um Banco de Dados Relacional e possui as seguintes características:\n\n+ Armazenam as linhas de dados associadas a tabelas ou clusters;\n+ É composto por um conjunto de extensões alocados para uma estrutura lógica;\n+ Existem vários tipos como de tabelas, índices e outros.",
        options: [
          "Extensão (extent)",
          "Tablespace",
          "Segment (segmento)",
          "Database"
        ],
        correctAnswer: 2
      },
      {
        id: 24,
        text: "[Projeto Físico de Banco de Dados Relacional] Assinale qual o significado dos arquivos classificados como Control File em um Banco de Dados Relacional, por exemplo, no Oracle.",
        options: [
          "Metadados",
          "Arquivo de Dados",
          "Arquivo de LOG e recuperação.",
          "Conceitual"
        ],
        correctAnswer: 0
      },
      {
        id: 25,
        text: "[Projeto Físico de Banco de Dados Relacional] Conhecendo um pouco mais os Sistemas Gerenciadores de Banco de Dados (SGBD) e sua organização, o estudo sobre tablespace aconteceu. Assim, selecione uma ou mais opções corretas que sejam relacionadas às características dos tablespaces no SGBD.",
        options: [
          "É constituído por nenhum, um ou mais arquivos.",
          "Agrupa arquivos de dados que são armazenados pelo SGBD.",
          "Um mesmo arquivo de dados pode pertencer a um ou mais tablespaces.",
          "Um tablespace só pertencerá a uma única base de dados."
        ],
        correctAnswer: [1, 3]
      },
      {
        id: 26,
        text: "[Projeto Físico de Banco de Dados Relacional] Indique qual ou quais das decisões abaixo são possíveis de serem realizadas com segurança e adequadamente para o projeto físico de um banco de dados que será implementado por um projeto de banco de dados.",
        options: [
          "Definir qual a chave primária e estrangeira entre as tabelas do projeto.",
          "Decidir se a Integridade Referencial será garantida pelo SGBD ou pela aplicação.",
          "Definir os índices convenientes a serem criados neste projeto.",
          "Decidir os tipos de colunas adequados ao projeto."
        ],
        correctAnswer: [1, 2, 3]
      },
      {
        id: 27,
        text: "[Projeto Físico de Banco de Dados Relacional] Indique quais são as estruturas lógicas de um banco de dados relacional que permitem sua melhor organização na implementação física consequente.",
        options: [
          "Tablespace",
          "Datafile",
          "Extensão (extent)",
          "Bloco do Sistema Operacional"
        ],
        correctAnswer: [0, 2]
      }
    ]
  },
  {
    id: "v5",
    title: "Simulado 5 (V5)",
    description: "Questões do Simulado 5 (V5) (21 questões)",
    questions: [
      {
        id: 1,
        text: "[Administração dos Dados] O dado é gerido em todo o seu ciclo de vida, principalmente quando ele está inserido nas operações de negócio e não mais apenas no ciclo de vida do desenvolvimento dos sistemas.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 0
      },
      {
        id: 2,
        text: "[Administração dos Dados] A Data Sciense é a Ciência de Dados que geralmente envolve grande quantidade de dados e tem foco em análises para compreender o que aconteceu com a organização que a utiliza.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 1
      },
      {
        id: 3,
        text: "[Administração dos Dados] (CESPE / CEBRASPE - 2008) Com base nos conceitos de Administração de Bancos de Dados, julgue os seguintes itens. A Administração de Dados está voltada para o planejamento conceitual e a organização dos recursos de dados. Por sua vez, a Administração de Banco de Dados está voltada para aspectos técnicos associados a um ambiente específico de um sistema de gerenciamento de banco de dados, aspectos estes relativos à operação e manutenção física de um conjunto de bancos de Dados.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 0
      },
      {
        id: 4,
        text: "[Administração dos Dados] Escolha a opção que NÃO corresponde às funções da Administração dos Dados (ADD) no nível de SISTEMA.",
        options: [
          "Desenvolvimento de políticas e padrões a serem adotados nos dados.",
          "Gerenciamento do Sistema Gerenciador de Banco de Dados (SGBD).",
          "Otimização do SGBD buscando a sua melhor eficiência.",
          "Solução de conflitos de dados."
        ],
        correctAnswer: 2
      },
      {
        id: 5,
        type: "text",
        text: "[Administração dos Dados] O processo de analisar os concorrentes do setor (ou área), fazendo comparações entre as práticas do seu negócio com as estratégias e formas de trabalho adotadas pelos concorrentes e outros atores em um determinado cenário corresponde a uma técnica muito empregada por organizações, sendo interessante para a Administração dos Dados. Complete a frase respeitando as normas da língua portuguesa com uma única palavra e sem espaços, caso queira que sua resposta possa estar correta.",
        phrase: "O _______ consiste na pesquisa e conhecimento profundo de quem são os concorrentes do setor e como eles trabalham.",
        correctAnswer: "benchmarking"
      },
      {
        id: 6,
        type: "text",
        text: "[Administração dos Dados] Reflita sobre a frase que deverá ser preenchida sem nenhum espaço, mas fazendo referência importante para a área de Banco de Dados usando somente uma das SIGLAS que complete esta frase CORRETAMENTE e no singular. Por exemplo: SGBD - Sistema Gerenciador de Banco de Dados; DBA - Administração de Banco de Dados; ADD - Administração de Dados.",
        phrase: "A _______ abrange todo sistema de informação e NÃO apenas os de processamento de dados, sendo seu objetivo principal a estratégia de negócio e seus reflexos.",
        correctAnswer: "ADD"
      },
      {
        id: 7,
        type: "text",
        text: "[Administração dos Dados] Algumas das principais funções desse profissional de TI são: Garantir a segurança e integridade dos dados; Monitorar o desempenho do banco de dados; Controlar o acesso aos dados; Planejar e implementar a estrutura física e lógica do banco; Otimizar consultas.",
        phrase: "O ADMINISTRADOR DE _______ é o profissional responsável por gerenciar, manter e proteger os sistemas de banco de dados de uma organização.",
        correctAnswer: "Banco de Dados"
      },
      {
        id: 8,
        text: "[Administração dos Dados] Selecione a opção ou as opções que são provenientes de uma MÁ (ruim) Administração de Dados nas organizações.",
        options: [
          "Os dados podem estar incorretos ou incompletos no SGBD (Sistema Gerenciados de Banco de Dados).",
          "Os dados necessários para as atividades da organização podem não estarem armazenados no SGBD.",
          "Pode não existir uma forma de saber como localizar os dados quando são necessários, apesar de estarem no SGBD.",
          "Alguns dados podem nunca serem inseridos no SGBD, sendo então perdidos ao possível aproveitamento da organização."
        ],
        correctAnswer: [0, 1, 2, 3]
      },
      {
        id: 9,
        text: "[Administração dos Dados] Estudando a Administração de Dados (AD ou ADD) e a Administração de Banco de Dados (DBA) nas Organizações, percebe-se que:",
        options: [
          "A ADD corresponde a um suporte da DBA.",
          "A DBA corresponde a um suporte da ADD.",
          "A ADD é orientada aos aspectos técnicos e físicos da gestão do banco de dados da organização.",
          "A ADD atua como suporte à área de negócio focando seus objetivos nos aspectos lógicos da gestão de dados."
        ],
        correctAnswer: [1, 3]
      },
      {
        id: 10,
        text: "[Administração dos Dados] Selecione só as opções com afirmações corretas.\n1. A administração de base de dados visa à instalação, manutenção e uso do SGBD para atender requisitos predefinidos, ou seja, a implantação de estruturas de dados em plataformas de hardware e software.\n2. A administração de dados (ADD) tem como missão manter atual os modelos de dados corporativos e harmonizar os setores decorrentes da interpretação dos mesmos de forma a manter os modelos, as estruturas lógicas e físicas dos dados, mantendo-as consistentes de acordo com as regras de negócio definidas pela organização.",
        options: [
          "A afirmação 2 está correta.",
          "A afirmação 1 está correta.",
          "A afirmação 1 está incorreta.",
          "A afirmação 2 está incorreta."
        ],
        correctAnswer: [1, 3]
      },
      {
        id: 11,
        text: "[Transações e Concorrência em Banco de Dados] Para analisar o processamento Concorrente em Banco de Dados por bloqueio é importante representar somente as duas situações existentes, geralmente, denominadas como de bloqueio Compartilhado (S) e Exclusivo (X).",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 1
      },
      {
        id: 12,
        text: "[Transações e Concorrência em Banco de Dados] (CESPE 2010) Um sistema de gerenciamento de bases de dados é o sistema que gera, opera e mantém bases de dados e, como tal, deve incluir todos os programas necessários para essa finalidade.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 0
      },
      {
        id: 13,
        text: "[Transações e Concorrência em Banco de Dados] A garantia da manipulação adequada dos dados armazenados em uma base de dados é fornecida pelo Sistema Gerenciador de Banco de Dados (SGBD) associado a esta base de dados (BD).",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 0
      },
      {
        id: 14,
        type: "text",
        text: "[Transações e Concorrência em Banco de Dados] Nos Sistemas Gerenciadores de Banco de Dados Relacionais (SGBDR) são fornecidos às organizações que os utilizam o controle centralizado de todos os seus dados. O funcionamento dos SGBDR é baseado no processamento de unidades lógicas de trabalho conhecidas como? Preencha a frase com uma única palavra (sem espaços) no plural e com a grafia correta em português, se deseja que sua resposta esteja certa.",
        phrase: "O funcionamento dos SGBDR é baseado no processamento de _______, que correspondem as suas unidades lógicas de trabalho.",
        correctAnswer: "transações"
      },
      {
        id: 15,
        text: "[Transações e Concorrência em Banco de Dados] Algumas técnicas ou lógicas foram estudadas sobre como os Sistemas Gerenciadores de Banco de Dados (SGBD) trabalham com o processamento concorrente em suas transações. Dentre as técnicas estudadas também foram abordadas algumas fragilidades ou dificuldades que o SGBD precisa prever e tratar, entre eles se destaca a anomalia DEADLOCK. Qual das técnicas estudadas é resistente ao DEADLOCK?",
        options: [
          "Esquemas de Multiversão",
          "Agregação de itens de dados",
          "Protocolo de Bloqueio",
          "Ordenação por Timestamp"
        ],
        correctAnswer: 3
      },
      {
        id: 16,
        text: "[Transações e Concorrência em Banco de Dados] No contexto do processamento de transações de bancos de dados, suponha que uma transação Ta detém um bloqueio compartilhado no registro Ra e que uma transação Tb detém um bloqueio exclusivo no registro Rb. Nessas condições, analise as afirmativas e selecione só as corretas.\n\nA= Ta solicita um bloqueio exclusivo em Rb, ficando Ta em espera\nB= Tb solicita um bloqueio compartilhado em Ra e o obterá\nC= Tb solicita um bloqueio exclusivo em Ra, ficando Tb em espera\nD= Ta solicita um bloqueio compartilhado em Rb e o obterá.",
        options: [
          "As afirmativas A, B, C e D estão corretas.",
          "Somente as afirmativas A, B e C estão corretas.",
          "Somente as afirmativas A e B estão corretas.",
          "Somente as afirmativas C e D estão corretas."
        ],
        correctAnswer: 1
      },
      {
        id: 17,
        text: "[Transações e Concorrência em Banco de Dados] Um analista decidiu implementar um sistema usando um SGBD Relacional. Nesse sistema, era necessário transferir uma quantia de dinheiro de uma conta de um correntista para outra conta de outro correntista. Entretanto, isso só pode ser feito por meio de 2 operações consecutivas. Temendo que uma interrupção qualquer no SGBD perdesse ou duplicasse a quantia, colocou as 2 operações em uma só transação. As transações nos SGBD têm várias propriedades, dentre as quais a garantia de realizar todas ou nenhuma das operações dentro da transação. Qual é essa propriedade?",
        options: [
          "Atomicidade",
          "Durabilidade",
          "Isolamento",
          "Independência"
        ],
        correctAnswer: 0
      },
      {
        id: 18,
        text: "[Transações e Concorrência em Banco de Dados] Sobre transações e seus comandos na linguagem SQL, marque só a afirmativa verdadeira:\n\nA) Comandos COMMIT, ROLLBACK e DROP fazem parte do controle de transações do SQL;\nB) Comando ROLLBACK fecha o bloco da transação e indica que ela deve ser terminada, mas tudo que ela fez será descartado por algo errado que aconteceu e nada realizado por ela persistirá no BD;\nC) A atomicidade da transação garante que ela executa com sucesso todas suas operações ou, em caso de falha, desfaz apenas as operações já executadas que a causaram.",
        options: [
          "Apenas A.",
          "Apenas A e B.",
          "Apenas B.",
          "Apenas B e C."
        ],
        correctAnswer: 2
      },
      {
        id: 19,
        text: "[Transações e Concorrência em Banco de Dados] Na representação das três transações 0, 1 e 2 pode ser observada a sequência de suas principais operações relacionadas a concorrência entre as três. Imagine que a transação zero (To) teve uma falha e será abortada, o que deverá acontecer com as transações um e dois desta escala. Selecione uma ou mais opções entre as possíveis.",
        image: "./escalaConcorrenciaBD.png",
        options: [
          "Provocará o retorno em cascata de T1 e T2.",
          "Provocará a efetivação de T1 e T2 porque não existe conflito entre as três transações.",
          "Promoverá a efetivação de T2, que não tem escreva, mas retornará T1.",
          "Abortará parcialmente To (só o escreva) e efetivará todas as operações de leia e também T1 e T2 totalmente."
        ],
        correctAnswer: [0]
      },
      {
        id: 20,
        text: "[Transações e Concorrência em Banco de Dados] O protocolo de bloqueio em duas fases permite que uma transação bloqueie um item de dado somente após desbloqueá-lo. No entanto, em um refinamento ao seu funcionamento básico de bloqueio em duas fases esse protocolo poderia realizar o que? Selecione a opção ou opções que este REFINAMENTO permitiria para este protocolo.",
        options: [
          "Na fase de Expansão a transação poderia promover um bloqueio compartilhado para exclusivo.",
          "Na fase de Expansão a transação poderia obter bloqueios, mas não poderia realizar nenhum desbloqueio.",
          "Na fase de Encolhimento a transação poderia liberar bloqueios, mas não conseguiria obter somente os bloqueios exclusivos.",
          "Na fase de Encolhimento rebaixaria um bloqueio compartilhado para exclusivo."
        ],
        correctAnswer: [0]
      },
      {
        id: 21,
        text: "[Transações e Concorrência em Banco de Dados] Selecione a(s) afirmação(ões) correta(s) sobre TRANSAÇÃO no Sistema Gerenciador de Banco de Dados Relacional (SGBDR).\n\n1) Uma Transação inclui uma ou mais operações de acesso ao SGBDR, compreendendo inserir, deletar, modificar e consultar.\n2) Se operações contidas em uma transação são só de consultas, ela então é chamada de transação só de leitura, senão é chamada de leitura-escrita.\n3) Uma transação deve implementar ao menos 4 propriedades, da sigla ACIP: Atomicidade, Consistência, Isolamento, Persistência.",
        options: [
          "A afirmativa 2 está correta.",
          "A afirmativa 1 está correta.",
          "A afirmativa 3 está correta.",
          "Todas as afirmativas estão incorretas."
        ],
        correctAnswer: [0, 1]
      }
    ]
  },
  {
    id: "v6",
    title: "Simulado 6 (V6)",
    description: "Questões do Simulado 6 (V6) (34 questões)",
    questions: [
      {
        id: 1,
        text: "[Outras Tecnologias de Banco de Dados] As características inovadoras dos bancos de dados NoSQL facilitam um possível processo de migração para outro banco de dados.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 1
      },
      {
        id: 2,
        text: "[Outras Tecnologias de Banco de Dados] As bases de dados NoSQL NÃO têm modelos flexíveis de armazenamento de dados.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 1
      },
      {
        id: 3,
        text: "[Outras Tecnologias de Banco de Dados] Uma base de dados NoSQL usa linguagem SQL na apuração de suas consultas.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 1
      },
      {
        id: 4,
        text: "[Outras Tecnologias de Banco de Dados] No que consiste o processo de fragmentação MISTA nos Banco de Dados Distribuídos?",
        options: [
          "Na fragmentação que envolve Banco de Dados diferentes, por exemplo, Oracle com MySQL, DB2 com PostGreSQL, entre outras combinações.",
          "Na fragmentação que permite a cardinalidade entre diferentes tabelas entre bancos de dados diferentes.",
          "Na fragmentação com cardinalidade que varia entre entidades conforme a regra de negócio envolvida na modelagem.",
          "Na fragmentação que combina o tipo horizontal e vertical de fragmentação."
        ],
        correctAnswer: 3
      },
      {
        id: 5,
        text: "[Outras Tecnologias de Banco de Dados] A tecnologia de Banco de Dados Textual (SGBDT) é organizada em diferentes tipos de arquivos, estando entre os mais importantes o arquivo responsável por armazenar os registros no banco de dados realmente.\n\nSelecione entre as opções disponíveis qual seria a denominação deste tipo de arquivo que tem tal responsabilidade.",
        options: [
          "Arquivo Mestre",
          "Arquivo de Metadados",
          "Arquivo de Controle",
          "Arquivo Invertido"
        ],
        correctAnswer: 3
      },
      {
        id: 6,
        text: "[Outras Tecnologias de Banco de Dados] Entre várias tecnologias existentes para Banco de Dados, analise as três vantagens relacionadas abaixo e selecione qual seria a tecnologia de Banco de Dados que as três estariam relacionadas como as principais vantagens dessa tecnologia.\n\n- Armazenamento de dados espaciais e descritivos integrados;\n- Capacidades avançadas de análise espacial;\n- Eficiência em operações de interoperabilidade e integração de dados multissensoriais.",
        options: [
          "Banco de Dados Temporal",
          "Banco de Dados Geográfico",
          "Banco de Dados Móveis",
          "Banco de Dados de Colunas"
        ],
        correctAnswer: 1
      },
      {
        id: 7,
        text: "[Outras Tecnologias de Banco de Dados] Analise as afirmações e selecione qual entre elas seria verdadeira sobre a tecnologia de armazenamento de dados SEMIESTRUTURADOS.",
        options: [
          "São baseados em tabelas rígidas com esquemas predefinidos.",
          "Usam documentos do tipo JSON ou XML para armazenar dados e suas descrições.",
          "Não suportam consultas flexíveis ou dinâmicas.",
          "Requerem um esquema fixo para todos os dados."
        ],
        correctAnswer: 1
      },
      {
        id: 8,
        text: "[Outras Tecnologias de Banco de Dados] Qual é a principal desvantagem dos bancos de dados colunares em operações de tuplas linha a linha?",
        options: [
          "Baixo desempenho em transações pequenas.",
          "Armazenamento eficiente.",
          "Alta latência em consultas analíticas.",
          "Complexidade na compressão de dados."
        ],
        correctAnswer: 0
      },
      {
        id: 9,
        type: "text",
        text: "[Outras Tecnologias de Banco de Dados] Diante dos estudos e características dos Bancos de Dados Dedutivos (SGBDDed), analise a afirmação a seguir e a complete corretamente, não usando nenhum espaço em branco em sua resposta e respeitando as regras gramaticais da Língua Portuguesa (concordância e sintaxe, principalmente).\n\nAs pesquisas ou consultas realizadas sobre a tecnologia dos Bancos de Dados Dedutivos (SGBDDed) geram os chamados p________.",
        phrase: "Qual expressão muito comum na tecnologia dos SGBDDed completaria a frase anterior corretamente? Preencha-a aqui: _______",
        correctAnswer: "predicados"
      },
      {
        id: 10,
        type: "text",
        text: "[Outras Tecnologias de Banco de Dados] A tecnologia de Banco de Dados de Colunas (BD de Colunas) tem uma maneira única de trabalhar com as tuplas para não perder nenhum dado.\n\nAcerca dessa importante informação para os BD de Colunas, complete a frase a seguir, respeitando as regras gramaticais da Língua Portuguesa e não usando nenhum espaço em branco, além de sua resposta estar no plural para poder ser considerada correta.",
        phrase: "A tecnologia de BD de Colunas utiliza _______ virtuais para localizar as tuplas associadas a cada coluna.",
        correctAnswer: "identificadores"
      },
      {
        id: 11,
        type: "text",
        text: "[Outras Tecnologias de Banco de Dados] Na tecnologia dos Bancos de Dados Orientados a Objetos existe um conceito importante relacionado à expressão (sigla) OID. Complete a frase abaixo com o exato significado desta sigla (OID) em sua linguagem natural (inglês), estando no singular, para que sua resposta possa ser considerada correta. Utilize somente um espaço em branco para separar cada palavra em sua resposta.",
        phrase: "O significado de OID nos Bancos de Dados Orientados a Objetos é _______.",
        correctAnswer: "Object Identifier"
      },
      {
        id: 12,
        type: "text",
        text: "[Outras Tecnologias de Banco de Dados] Após o estudo sobre as tecnologias de banco de dados é solicitada a reflexão sobre os V's que são associados ao BIG DATA e as suas principais características. Complete a frase a seguir usando uma expressão em português no singular e sem espaço, correspondendo ela a um desses V's.",
        phrase: "Uma característica importante entre os V's do BIG DATA que se refere à precisão dos dados é a _______.",
        correctAnswer: "veracidade"
      },
      {
        id: 13,
        text: "[Outras Tecnologias de Banco de Dados] Quais são os principais DESAFIOS enfrentados no processamento e análise da tecnologia de BIG DATA?",
        options: [
          "Integração de dados de diferentes fontes e formatos.",
          "Armazenamento e gerenciamento de grandes volumes de dados.",
          "Escalabilidade e desempenho dos sistemas de processamento.",
          "Interpretação e visualização das análises geradas/apuradas."
        ],
        correctAnswer: [0, 1, 2, 3]
      },
      {
        id: 14,
        text: "[Outras Tecnologias de Banco de Dados] Quais das seguintes afirmações correspondem a vantagens que estariam associadas aos DATA LAKES? Selecione somente a(s) vantagem(ns).",
        options: [
          "Alto custo de manutenção",
          "Armazenamento escalável",
          "Suporte para múltiplos formatos de dados",
          "Estrutura rígida de dados"
        ],
        correctAnswer: [1, 2]
      },
      {
        id: 15,
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] Os dados NÃO ESTRUTURADOS, também chamados de DESESTRUTURADOS, possuem como suas características particulares a estrutura irregular e embutida (misturada) nos dados.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 1
      },
      {
        id: 16,
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] Apurando as características dos tipos de dados diferentes é possível observar que somente os SEMIESTRUTURADOS possuem uma estrutura irregular, extensa e descritiva.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 1
      },
      {
        id: 17,
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] A expressão dos \"Quatro V's do Big Data\" (The Four V's of Big Data) corresponde a algumas das principais características da tecnologia do BIG DATA, fazendo referência a:\n\nVariedade;\nVeracidade;\nVolume e\nVersatilidade.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 1
      },
      {
        id: 18,
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] A estudante Ana Paula está matriculada na UnB.\n\nTal informação possui um agente interventor \"matriculada\" correspondendo a relação Material na Ontologia da Fundamentação.",
        options: ["Verdadeiro", "Falso"],
        correctAnswer: 0
      },
      {
        id: 19,
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] Os depósitos de dados voltados para o processo decisório gerencial e que podem ser definidos como espécies de mesmo tipo e estrutura são chamados de?\n\nSelecione a opção mais correta para responder a questão acima entre as alternativas disponíveis a seguir.",
        options: [
          "Business Intelligence e Data Mining.",
          "Data Mart e Data Warehouse.",
          "Data Warehouse e Data Mining.",
          "Data Mining e Data mart."
        ],
        correctAnswer: 1
      },
      {
        id: 20,
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] Qual das alternativas abaixo descreve melhor o Data Mining ?",
        options: [
          "Mineração de dados com a intenção de extrair de uma base de dados algum \"conhecimento\".",
          "É uma \"Mina de dados\", sendo uma base de dados que contém um grande amontoado de dados.",
          "Mineração de datas com a intenção de catalogar manipulações realizadas sobre um bancos de dados (DML's e DDL's).",
          "Mina que armazena e tem a responsabilidade de manipular datas (aspecto temporal) que descrevem as transações do banco de dados (LOGs)."
        ],
        correctAnswer: 0
      },
      {
        id: 21,
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] Conhecendo um pouco sobre a tecnologia do Business Intelligence (B.I.) é possível compreender seus principais objetivos. Assim, selecione entre as alternativas apresentadas por esta questão qual seria a mais correta e significativa aos objetivos do B.I.",
        options: [
          "Aumentar a capacidade de acesso aos dados",
          "Armazenar uma grande quantidade de dados",
          "Aumentar a segurança dos dados de uma empresa",
          "Ajudar na tomada de decisões de uma empresa"
        ],
        correctAnswer: 3
      },
      {
        id: 22,
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] A variação de padrões para o armazenamento persistente de dados justifica o uso de qual tipo de banco de dados entre os que foram estudados nesta disciplina, uma vez que esses padrões representam estruturas diferentes, configurando um cenário típico de uso de uma dessas tecnologias para guardar esses dados de maneira mais segura e confiável.",
        options: [
          "Relacional",
          "Orientado a objeto",
          "Semi-estruturado",
          "Distribuído"
        ],
        correctAnswer: 2
      },
      {
        id: 23,
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] \"Não existe uma separação entre os dados e o esquema, estando contidos como dados os próprios esquemas\".\n\nA afirmação acima está mais relacionada a qual dos tipos de dados relacionados a seguir?",
        options: [
          "Semiestruturado",
          "Estruturado",
          "Não estruturado",
          "A todos os tipos de dados."
        ],
        correctAnswer: 0
      },
      {
        id: 24,
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] Observando aspectos fundamentais da Ontologia algumas propriedades são identificadas e relevantes em sua elaboração.\n\nA RIGIDEZ é uma delas e possui diferentes características. Assim, selecione qual dos exemplos abaixo corresponderia a uma abordagem da RIGIDEZ sendo SEMI-RÍGIDA.",
        options: [
          "O conceito de Pessoa, quando Ana não pode deixar de ser uma Pessoa enquanto ela existir.",
          "O conceito Estudante, Ana pode deixar de ser Estudante, mas ela ainda continuará existindo.",
          "O conceito Potável, a água límpida e também o suco de fruta natural.",
          "O conceito Pai, José poderá um dia ser Pai, mas nunca deixará de ser Pessoa."
        ],
        correctAnswer: 2
      },
      {
        id: 25,
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] A partir da informação abaixo, selecione a opção mais correta entre as alternativas apresentadas das propriedades da Ontologia da Fundamentação (OF).\n\nO estudante Belchior está matriculado na UnB.",
        options: [
          "Corresponde a propriedade de Rigidez rígida porque Belchior pode deixar de ser estudante e continuar existindo.",
          "Corresponde a uma relação Material que possui o agente interventor \"matriculado\".",
          "Corresponde a propriedade de Dependência Específica uma vez que se pode contar os indivíduos (estudantes).",
          "Corresponde a uma relação Formal Externa entre Belchior e a UnB."
        ],
        correctAnswer: 1
      },
      {
        id: 26,
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] A Unified Foundation Ontology (UFO) está organizada em algumas partes.\n\nSelecione qual ou quais das opções NÃO corresponderia a uma das partes da UFO.",
        options: [
          "Uma ontologia de relações.",
          "Uma ontologia de entidades sociais.",
          "Uma ontologia de indivíduos.",
          "Uma ontologia de eventos."
        ],
        correctAnswer: [0]
      },
      {
        id: 27,
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] A possibilidade de modelagens alternativas envolve várias propostas interessantes, entre elas a Ontologia.\n\nNo entanto, algumas confusões estão relacionadas às suas definições. Assim, selecione a opção ou opções que NÃO são características da Ontologia, ou que NÃO a define corretamente.",
        options: [
          "Conjuntos de conceitos associados a palavras-chave.",
          "Esquemas de bancos de dados.",
          "Acordo conceitual compartilhado, descrito formalmente.",
          "Simples hierarquias."
        ],
        correctAnswer: [0, 1, 3]
      },
      {
        id: 28,
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] A linguagem XML (eXtensible Markup Language) objetiva tratar conteúdo, diferentemente da linguagem HTML (Hypertext Markup Language) que trabalha a apresentação.\n\nSelecione a(s) opção(ões) que indicam VANTAGENS interessantes de empregar a XML para manipulação e armazenamento de dados.",
        options: [
          "Estrutura os dados para o armazenamento mais eficiente",
          "Interoperabilidade",
          "Modularidade e Reutilização",
          "Extensibilidade"
        ],
        correctAnswer: [1, 2, 3]
      },
      {
        id: 29,
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] FUNDATEC, 2023\n\nSobre Web Semântica, analise as assertivas abaixo e selecione somente as corretas.",
        options: [
          "É externa a World Wide Web com o objetivo de tornar a informação mais acessível e utilizável por humanos e máquinas.",
          "Utiliza padrões e tecnologias como RDF e OWL para descrever e integrar dados e informações de diferentes fontes e domínios.",
          "Oferece a possibilidade de fazer buscas mais precisas e relevantes, através de consultas que consideram o significado e o contexto dos dados.",
          "Tem ênfase na gestão de conhecimento, tornando mais fácil a integração de informações em diferentes domínios de aplicação."
        ],
        correctAnswer: [1, 2, 3]
      },
      {
        id: 30,
        type: "text",
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] Complete a frase com uma palavra correta na Língua Portuguesa e sem usar nenhum espaço em branco, se desejar que sua resposta esteja correta.\n\nA expressão utilizada também deverá estar no plural e sem nenhum acento.",
        phrase: "O Cientista de Dados é o profissional responsável por transformar _______ em informações, ou produtos de informações, em uma organização.",
        correctAnswer: "dados"
      },
      {
        id: 31,
        type: "text",
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] Com uma abordagem inicial, que envolveu um estudo inicial sobre Ontologia, foi possível conhecer alguns aspectos importantes de sua fundamentação, principalmente explorando a Ontologia de Fundamentação (OF).\n\nAssim, compreenda a frase a seguir e a complete usando espaço somente onde for necessário para leitura adequada da frase a seguir. Tenha o cuidado na elaboração da frase correta para a língua Portuguesa, caso contrário a sua solução será considerada incorreta.",
        phrase: "A Ontologia de Fundamentação pretende fornecer maior nível semântico do mundo para a _______ de dado domínio de conhecimento.",
        correctAnswer: "Modelagem Conceitual"
      },
      {
        id: 32,
        type: "text",
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] Enquanto a web tradicional foi desenvolvida para ser entendida pelos usuários, a Web Semântica seria projetada para ser compreendida melhor pelas máquinas.\n\nPreencha a frase abaixo com uma única expressão (sem espaço) coerente que a completará corretamente, sem usar a forma plural e no qual a sua análise acontece quanto ao seu grau de Formalismo e ao aspecto Estrutural.",
        phrase: "A _______ permite representar explicitamente a semântica dos dados, mostrando as relações entre os conceitos.",
        correctAnswer: "Ontologia"
      },
      {
        id: 33,
        type: "text",
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] Analise o esclarecimento a seguir e complete a frase instrutiva corretamente para o tipo de dado mais pertinente.\n\nNão utilize nenhum espaço em branco ou qualquer caracter que não seja letra pertencente ao alfabeto em sua resposta para completar a frase correta na Língua Portuguesa e respeite o plural necessário para concordância correta da frase. Caso NÃO sejam respeitadas as regras de grafia indicadas e coerentes com a língua, sua resposta será considerada INCORRETA.",
        phrase: "Os Dados _______ são indicados como sem esquema (schemaless) e autodescritivos.",
        correctAnswer: "Semi-estruturados"
      },
      {
        id: 34,
        type: "text",
        text: "[Estratégias e Modelagens Alternativas em Bancos de Dados] Complete a frase a seguir sem usar espaços em branco e respeitando as regras da sintaxe da Língua Portuguesa, após refletir sobre a afirmação:\n\n\"Criados de acordo com alguma conceitualização que descreve conceitos e seus estados ou situações\"",
        phrase: "Importante para algumas áreas, inclusive para a Informática, pois produz artefatos relevantes a partir da Modelagem _______.",
        correctAnswer: "Conceitual"
      }
    ]
  }
];
