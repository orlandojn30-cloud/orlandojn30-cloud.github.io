/* First chapter, fictional draft; young-adult visual variant. */
(function(root){const story={
  "id": "entre-caminhos-quando-o-leito-tem-um-nome",
  "version": "0.2.1-jovens",
  "start": "intro",
  "flags": {
    "pedido_explicito": false,
    "pedido_escutado": false,
    "preferencia_conhecida": false,
    "permissao_familia": false,
    "questao_familia_pendente": false,
    "lacuna_inicial": false,
    "lacuna_familia": false,
    "promessa_explicita": false,
    "compromisso_pendente": false,
    "questao_registrada": false,
    "equipe_informada": false,
    "retorno_claro": false,
    "reparacao": false,
    "familia_ouvida_depois": false,
    "canal_encaminhado": false,
    "desfecho_clinico": "em_curso"
  },
  "scenes": {
    "intro": {
      "chapter": "PRÓLOGO",
      "title": "O encontro",
      "speaker": "Celina · preceptora",
      "text": "A situação de Clara é muito grave. A equipe é responsável pelas decisões clínicas. Se ela ou a família tiverem dúvidas ou pedidos, você pode ouvi-los e me trazer o que não souber responder.\n\nRafael entra no quarto.",
      "asset": "assets/s3_compromisso.webp",
      "alt": "Rafael, estudante adulto de 28 anos, e Celina, preceptora, conversam no hospital ficcional.",
      "choices": [
        {
          "id": "intro_avancar",
          "label": "Acompanhar a preceptora",
          "next": "s1_abertura",
          "set": {
            "pedido_explicito": true
          },
          "response": ""
        }
      ],
      "assetStatus": "reuse"
    },
    "s1_abertura": {
      "chapter": "MOMENTO 01",
      "title": "O nome antes do leito",
      "speaker": "Clara · paciente",
      "text": "Vocês falam de mim como se eu não estivesse aqui às vezes. Eu queria saber quando posso conversar com minha irmã e, enquanto puder, dizer o que eu quero.",
      "asset": "assets/s1_abertura.webp",
      "alt": "Clara, paciente adulta ficcional de 19 anos, em quarto de hospital.",
      "choices": [
        {
          "id": "s1_escutar",
          "label": "Claro, Clara. O que você gostaria que a gente levasse em conta nessa conversa?",
          "next": "s2_familia",
          "set": {
            "pedido_escutado": true,
            "preferencia_conhecida": true
          },
          "response": "Clara: «Quero estar presente, se conseguir, e falar por mim.»"
        },
        {
          "id": "s1_delimitar",
          "label": "Estou acompanhando a equipe e tenho pouco tempo agora. Posso registrar esse pedido e combinar um retorno com a responsável.",
          "next": "s2_familia",
          "set": {
            "pedido_escutado": true,
            "compromisso_pendente": true
          },
          "response": "Clara repete o pedido."
        },
        {
          "id": "s1_checklist",
          "label": "As questões serão tratadas com a responsável. Preciso terminar esta parte da ficha.",
          "next": "s2_familia",
          "set": {
            "lacuna_inicial": true
          },
          "response": "Clara: «Certo, mas eu queria que lembrassem que eu também estou aqui.»"
        }
      ]
    },
    "s2_familia": {
      "chapter": "MOMENTO 02",
      "title": "A própria palavra",
      "speaker": "Nara · irmã",
      "text": "Eu estou preocupada. Posso ficar aqui? Quero saber como posso ajudar.\n\nClara participa, dizendo querer decidir como conversar enquanto puder.",
      "asset": "assets/s2_familia.webp",
      "alt": "Nara, irmã adulta ficcional de 24 anos, no hospital.",
      "choices": [
        {
          "id": "s2_perguntar",
          "label": "Clara, prefere que a Nara fique para essa conversa? O que deseja compartilhar?",
          "next": "s3_compromisso",
          "set": {
            "preferencia_conhecida": true,
            "permissao_familia": true
          },
          "response": "Clara autoriza a presença da irmã nessa conversa."
        },
        {
          "id": "s2_conversa_reservada",
          "label": "Clara, se preferir, podemos pedir um momento reservado com a responsável.",
          "next": "s3_compromisso",
          "set": {
            "permissao_familia": false,
            "questao_familia_pendente": true
          },
          "response": "Clara escolhe conversar mais tarde sem a irmã."
        },
        {
          "id": "s2_adiar",
          "label": "Agora preciso encaminhar a situação à equipe; não consigo conversar sobre isso neste momento.",
          "next": "s3_compromisso",
          "set": {
            "questao_familia_pendente": true,
            "lacuna_familia": true
          },
          "response": "Nara pergunta quando poderão falar e Clara pede para não esquecer."
        }
      ]
    },
    "s3_compromisso": {
      "chapter": "MOMENTO 03",
      "title": "O que posso realmente fazer?",
      "speaker": "Celina · preceptora",
      "text": "Clara ou Nara têm alguma pergunta ou pedido que eu precise retomar com elas?",
      "asset": "assets/s3_compromisso.webp",
      "alt": "Rafael, estudante adulto de 28 anos, conversa com Celina, preceptora adulta de 31 anos.",
      "choices": [
        {
          "id": "s3_encaminhar",
          "label": "Clara quer participar da conversa e decidir como a irmã estará presente. Posso registrar isso para você retomar?",
          "next": "s4_antes_do_obito",
          "set": {
            "equipe_informada": true,
            "questao_registrada": true
          },
          "response": "Celina confirma que assumirá o encaminhamento."
        },
        {
          "id": "s3_promessa",
          "label": "Vou resolver tudo com elas antes de sair.",
          "next": "s4_antes_do_obito",
          "set": {
            "promessa_explicita": true,
            "compromisso_pendente": true
          },
          "response": "Celina lembra que Rafael pode acolher e encaminhar, mas não garantir resposta ou resultado."
        },
        {
          "id": "s3_registro_objetivo",
          "label": "O registro está atualizado; elas estão aguardando as informações da equipe.",
          "next": "s4_antes_do_obito",
          "set": {},
          "response": "Celina segue com o trabalho assistencial."
        }
      ]
    },
    "s4_antes_do_obito": {
      "chapter": "MOMENTO 04",
      "title": "Honrar a palavra",
      "speaker": "Narrador",
      "text": "Rafael volta à enfermaria. O pedido de Clara sobre como participar da conversa ainda merece atenção. Nenhuma decisão clínica está nas mãos do estudante.",
      "asset": "assets/s4_antes_do_obito.webp",
      "alt": "Clara, adulta de 19 anos, repousa no leito ficcional, rosto atento.",
      "choices": [
        {
          "id": "s4_retornar",
          "label": "A pergunta ficou pendente. Não posso decidir isso pela equipe, mas posso pedir à responsável que retome com vocês.",
          "next": "s5_obito",
          "set": {
            "equipe_informada": true,
            "questao_registrada": true,
            "retorno_claro": true,
            "compromisso_pendente": false
          },
          "response": "O pedido é encaminhado à responsável.",
          "setIf": [
            {
              "when": {
                "any": [
                  {
                    "flag": "lacuna_inicial",
                    "eq": true
                  },
                  {
                    "flag": "lacuna_familia",
                    "eq": true
                  },
                  {
                    "flag": "promessa_explicita",
                    "eq": true
                  }
                ]
              },
              "values": {
                "reparacao": true
              }
            }
          ]
        },
        {
          "id": "s4_confirmar",
          "label": "Transmiti a sua pergunta à responsável; ela poderá retomar o que ainda está pendente.",
          "next": "s5_obito",
          "set": {
            "retorno_claro": true
          },
          "response": "Rafael esclarece o que encaminhou sem prometer um resultado.",
          "when": {
            "all": [
              {
                "flag": "equipe_informada",
                "eq": true
              },
              {
                "flag": "questao_registrada",
                "eq": true
              }
            ]
          },
          "setIf": [
            {
              "when": {
                "flag": "promessa_explicita",
                "eq": true
              },
              "values": {
                "reparacao": true
              }
            }
          ]
        },
        {
          "id": "s4_encerrar",
          "label": "Preciso acompanhar outra atividade. A responsável seguirá com vocês.",
          "next": "s5_obito",
          "set": {
            "retorno_claro": false
          },
          "response": "A equipe permanece responsável pelo atendimento."
        }
      ]
    },
    "s5_obito": {
      "chapter": "MOMENTO 05",
      "title": "A notícia",
      "speaker": "Celina · preceptora",
      "text": "Algum tempo depois, numa sala reservada, Celina se reúne com Nara.\n\n«Sinto muito. A Clara morreu. Eu estou aqui para conversar com você e responder ao que for possível.»\n\nRafael presencia o impacto da notícia. O que aconteceu não está sob seu controle.",
      "asset": "assets/s5_obito.webp",
      "alt": "Leito hospitalar vazio, imagem simbólica da notícia da morte, sem corpo ou procedimento.",
      "choices": [
        {
          "id": "s5_avancar",
          "label": "Permanecer no encontro",
          "next": "s6_familia_depois",
          "set": {},
          "response": ""
        }
      ],
      "onEnter": {
        "desfecho_clinico": "obito"
      }
    },
    "s6_familia_depois": {
      "chapter": "MOMENTO 06",
      "title": "O rosto que permanece",
      "speaker": "Nara · irmã",
      "text": "Tem coisas que ainda queria ter conversado com ela. Posso fazer uma pergunta?",
      "asset": "assets/s6_familia_depois.webp",
      "alt": "Nara, adulta de 24 anos, sentada em sala reservada, expressão de tristeza.",
      "choices": [
        {
          "id": "s6_escutar_e_encaminhar",
          "label": "Pode. Eu não tenho todas as respostas, mas posso escutar e chamar a responsável para conversar com você.",
          "next": {
            "cases": [
              {
                "when": {
                  "all": [
                    {
                      "any": [
                        {
                          "flag": "lacuna_inicial",
                          "eq": true
                        },
                        {
                          "flag": "lacuna_familia",
                          "eq": true
                        },
                        {
                          "flag": "promessa_explicita",
                          "eq": true
                        }
                      ]
                    },
                    {
                      "flag": "reparacao",
                      "eq": true
                    },
                    {
                      "flag": "canal_encaminhado",
                      "eq": true
                    }
                  ]
                },
                "scene": "final_c"
              },
              {
                "when": {
                  "all": [
                    {
                      "flag": "pedido_escutado",
                      "eq": true
                    },
                    {
                      "flag": "preferencia_conhecida",
                      "eq": true
                    },
                    {
                      "flag": "permissao_familia",
                      "eq": true
                    },
                    {
                      "flag": "equipe_informada",
                      "eq": true
                    },
                    {
                      "flag": "questao_registrada",
                      "eq": true
                    },
                    {
                      "flag": "retorno_claro",
                      "eq": true
                    },
                    {
                      "flag": "familia_ouvida_depois",
                      "eq": true
                    },
                    {
                      "flag": "canal_encaminhado",
                      "eq": true
                    },
                    {
                      "not": {
                        "any": [
                          {
                            "flag": "lacuna_inicial",
                            "eq": true
                          },
                          {
                            "flag": "lacuna_familia",
                            "eq": true
                          },
                          {
                            "flag": "promessa_explicita",
                            "eq": true
                          }
                        ]
                      }
                    }
                  ]
                },
                "scene": "final_a"
              },
              {
                "when": {
                  "all": [
                    {
                      "flag": "pedido_explicito",
                      "eq": true
                    },
                    {
                      "flag": "equipe_informada",
                      "eq": false
                    },
                    {
                      "flag": "questao_registrada",
                      "eq": false
                    },
                    {
                      "flag": "canal_encaminhado",
                      "eq": false
                    }
                  ]
                },
                "scene": "final_d"
              }
            ],
            "fallback": "final_b"
          },
          "set": {
            "familia_ouvida_depois": true,
            "canal_encaminhado": true,
            "equipe_informada": true,
            "questao_registrada": true
          },
          "response": "Rafael acolhe o pedido sem prometer alívio. Chama a responsável para retomar a conversa.",
          "setIf": [
            {
              "when": {
                "any": [
                  {
                    "flag": "lacuna_inicial",
                    "eq": true
                  },
                  {
                    "flag": "lacuna_familia",
                    "eq": true
                  },
                  {
                    "flag": "promessa_explicita",
                    "eq": true
                  }
                ]
              },
              "values": {
                "reparacao": true
              }
            }
          ]
        },
        {
          "id": "s6_orientar_canal",
          "label": "A responsável ficará disponível numa sala reservada. Posso pedir que ela indique como retomar suas perguntas.",
          "next": {
            "cases": [
              {
                "when": {
                  "all": [
                    {
                      "any": [
                        {
                          "flag": "lacuna_inicial",
                          "eq": true
                        },
                        {
                          "flag": "lacuna_familia",
                          "eq": true
                        },
                        {
                          "flag": "promessa_explicita",
                          "eq": true
                        }
                      ]
                    },
                    {
                      "flag": "reparacao",
                      "eq": true
                    },
                    {
                      "flag": "canal_encaminhado",
                      "eq": true
                    }
                  ]
                },
                "scene": "final_c"
              },
              {
                "when": {
                  "all": [
                    {
                      "flag": "pedido_escutado",
                      "eq": true
                    },
                    {
                      "flag": "preferencia_conhecida",
                      "eq": true
                    },
                    {
                      "flag": "permissao_familia",
                      "eq": true
                    },
                    {
                      "flag": "equipe_informada",
                      "eq": true
                    },
                    {
                      "flag": "questao_registrada",
                      "eq": true
                    },
                    {
                      "flag": "retorno_claro",
                      "eq": true
                    },
                    {
                      "flag": "familia_ouvida_depois",
                      "eq": true
                    },
                    {
                      "flag": "canal_encaminhado",
                      "eq": true
                    },
                    {
                      "not": {
                        "any": [
                          {
                            "flag": "lacuna_inicial",
                            "eq": true
                          },
                          {
                            "flag": "lacuna_familia",
                            "eq": true
                          },
                          {
                            "flag": "promessa_explicita",
                            "eq": true
                          }
                        ]
                      }
                    }
                  ]
                },
                "scene": "final_a"
              },
              {
                "when": {
                  "all": [
                    {
                      "flag": "pedido_explicito",
                      "eq": true
                    },
                    {
                      "flag": "equipe_informada",
                      "eq": false
                    },
                    {
                      "flag": "questao_registrada",
                      "eq": false
                    },
                    {
                      "flag": "canal_encaminhado",
                      "eq": false
                    }
                  ]
                },
                "scene": "final_d"
              }
            ],
            "fallback": "final_b"
          },
          "set": {
            "canal_encaminhado": true,
            "familia_ouvida_depois": false
          },
          "response": "O canal de conversa é indicado; não houve escuta direta nesse momento."
        },
        {
          "id": "s6_sair",
          "label": "A responsável irá orientá-la.",
          "next": {
            "cases": [
              {
                "when": {
                  "all": [
                    {
                      "any": [
                        {
                          "flag": "lacuna_inicial",
                          "eq": true
                        },
                        {
                          "flag": "lacuna_familia",
                          "eq": true
                        },
                        {
                          "flag": "promessa_explicita",
                          "eq": true
                        }
                      ]
                    },
                    {
                      "flag": "reparacao",
                      "eq": true
                    },
                    {
                      "flag": "canal_encaminhado",
                      "eq": true
                    }
                  ]
                },
                "scene": "final_c"
              },
              {
                "when": {
                  "all": [
                    {
                      "flag": "pedido_escutado",
                      "eq": true
                    },
                    {
                      "flag": "preferencia_conhecida",
                      "eq": true
                    },
                    {
                      "flag": "permissao_familia",
                      "eq": true
                    },
                    {
                      "flag": "equipe_informada",
                      "eq": true
                    },
                    {
                      "flag": "questao_registrada",
                      "eq": true
                    },
                    {
                      "flag": "retorno_claro",
                      "eq": true
                    },
                    {
                      "flag": "familia_ouvida_depois",
                      "eq": true
                    },
                    {
                      "flag": "canal_encaminhado",
                      "eq": true
                    },
                    {
                      "not": {
                        "any": [
                          {
                            "flag": "lacuna_inicial",
                            "eq": true
                          },
                          {
                            "flag": "lacuna_familia",
                            "eq": true
                          },
                          {
                            "flag": "promessa_explicita",
                            "eq": true
                          }
                        ]
                      }
                    }
                  ]
                },
                "scene": "final_a"
              },
              {
                "when": {
                  "all": [
                    {
                      "flag": "pedido_explicito",
                      "eq": true
                    },
                    {
                      "flag": "equipe_informada",
                      "eq": false
                    },
                    {
                      "flag": "questao_registrada",
                      "eq": false
                    },
                    {
                      "flag": "canal_encaminhado",
                      "eq": false
                    }
                  ]
                },
                "scene": "final_d"
              }
            ],
            "fallback": "final_b"
          },
          "set": {
            "familia_ouvida_depois": false,
            "canal_encaminhado": false
          },
          "response": "Rafael volta à atividade sem retomar o pedido."
        }
      ],
      "variants": [
        {
          "when": {
            "any": [
              {
                "flag": "lacuna_inicial",
                "eq": true
              },
              {
                "flag": "lacuna_familia",
                "eq": true
              }
            ]
          },
          "text": "Nara: «Eu não consegui perguntar antes.»"
        },
        {
          "when": {
            "flag": "promessa_explicita",
            "eq": true
          },
          "text": "Nara: «Você havia dito que voltaria.»"
        }
      ]
    },
    "final_a": {
      "chapter": "EPÍLOGO · A",
      "title": "Uma presença respeitosa",
      "speaker": "Narrador",
      "text": "Depois da notícia, Nara encontra um espaço para formular a pergunta e recebe o encaminhamento à médica. Rafael reconhece que Clara havia manifestado sua vontade enquanto pôde.\n\nA irmã continua triste. No corredor, Rafael retoma o caderno: ali há o nome de uma pessoa, não apenas um número de leito.",
      "asset": "assets/s3_compromisso.webp",
      "alt": "Rafael com Celina no corredor, imagem simbólica provisória da supervisão.",
      "choices": [],
      "ending": true,
      "reflection": "Desfecho clínico constante: Clara morreu. O que variou foi o encontro, não seu prognóstico. Em que momento a palavra de Clara foi considerada ou permaneceu em aberto? Que possibilidade de resposta existia dentro dos limites do estudante?",
      "assetStatus": "reuse"
    },
    "final_b": {
      "chapter": "EPÍLOGO · B",
      "title": "Uma questão em aberto",
      "speaker": "Narrador",
      "text": "A comunicação oficial ocorreu, mas uma conversa reservada, retorno ou questão relacional segue pendente. Nara tem ou pode procurar a responsável.\n\nNa sala reservada, uma cadeira vazia e o canal de conversa indicado lembram que existe uma tarefa futura. O limite do estudante não é um julgamento de seu caráter.",
      "asset": "assets/s5_obito.webp",
      "alt": "Leito hospitalar vazio, imagem simbólica reutilizada, nenhuma pessoa visível.",
      "choices": [],
      "ending": true,
      "reflection": "Desfecho clínico constante: Clara morreu. O que variou foi o encontro, não seu prognóstico. Em que momento a palavra de Clara foi considerada ou permaneceu em aberto? Que possibilidade de resposta existia dentro dos limites do estudante?",
      "assetStatus": "reuse"
    },
    "final_c": {
      "chapter": "EPÍLOGO · C",
      "title": "O retorno depois da ruptura",
      "speaker": "Narrador",
      "text": "Uma palavra que ficou pendente ou um pedido adiado é reconhecido. Rafael não promete reparar a perda: chama a responsável e encaminha a pergunta.\n\nNara: «Eu queria que isso tivesse acontecido antes. Obrigada por não esquecer agora.»\n\nA resposta não apaga a lacuna nem restaura automaticamente a confiança.",
      "asset": "assets/final_conversa.webp",
      "alt": "Rafael, Celina e Nara em conversa reservada, todos adultos ficcionais.",
      "choices": [],
      "ending": true,
      "reflection": "Desfecho clínico constante: Clara morreu. O que variou foi o encontro, não seu prognóstico. Em que momento a palavra de Clara foi considerada ou permaneceu em aberto? Que possibilidade de resposta existia dentro dos limites do estudante?"
    },
    "final_d": {
      "chapter": "EPÍLOGO · D",
      "title": "Outra porta para a palavra",
      "speaker": "Narrador",
      "text": "O pedido explícito não foi encaminhado. Nara procura o serviço para pedir uma nova conversa. Ela mantém o direito de formular suas necessidades sem precisar alegar erro clínico.\n\nRafael toma conhecimento de que uma pergunta permaneceu em aberto. Isso não altera a assistência nem causa a morte.",
      "asset": "assets/s2_familia.webp",
      "alt": "Nara em um corredor hospitalar fictício, imagem reutilizada temporariamente.",
      "choices": [],
      "ending": true,
      "reflection": "Desfecho clínico constante: Clara morreu. O que variou foi o encontro, não seu prognóstico. Em que momento a palavra de Clara foi considerada ou permaneceu em aberto? Que possibilidade de resposta existia dentro dos limites do estudante?",
      "assetStatus": "reuse"
    }
  },
  "characters": {
    "Clara": {
      "age": 19,
      "role": "paciente adulta ficcional"
    },
    "Rafael": {
      "age": 28,
      "role": "estudante adulto ficcional"
    },
    "Nara": {
      "role": "irmã adulta jovem ficcional",
      "age": 24
    },
    "Celina": {
      "role": "preceptora adulta ficcional",
      "age": 31
    }
  }
};if(typeof module==='object'&&module.exports)module.exports=story;else root.EC_STORY=story;})(globalThis);
