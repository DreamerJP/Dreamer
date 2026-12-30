# 🌫️ DREAMER

*"In my restless dreams, I see that town... Silent Hill."*

---

## 📼 Transmission Log

Bem-vindo à minha dimensão pessoal.


---

## 🗝️ Navegação

> *"The fear of blood tends to create fear for the flesh."*

Explore cada seção como se caminhasse pelas ruas desertas de uma cidade que existe apenas em sonhos.

**Acesse:** [dreamerjp.github.io](https://dreamerjp.github.io/)

O site fica na raiz do endereço porque o repositório se chama `dreamerjp.github.io`. Links antigos, com `/Dreamer/` ou `/dreamer/`, são levados por `404.html` para a mesma página no endereço atual.

`Dreamer/Assets/Filmes/minha_lista_filmes.json` é um atalho (link simbólico) para a lista em `Assets/Filmes`. O DreamerTV lê a lista por esse endereço: não apagar.

---

## 🛰️ Página inicial

A cena 3D fica em `Assets/Home`:

- `cena.js`: arquivo que o site carrega, gerado a partir de `Fonte/`. Não editar direto.
- `Fonte/`: código da cena. Depois de mudar algo, rodar `node Assets/Home/Fonte/gerar.mjs`.
- `Mapas/`: imagens dos planetas e do céu, geradas por `python Assets/Home/Fonte/mapas.py`.

O que é baixado para gerar (three.js 0.188.0 e esbuild 0.28.2, do npm, e os mapas originais) vai para `.cache/`, que pode ser apagada. O endereço de cada mapa original está em `Fonte/mapas.py`. Gerar os mapas pede também numpy, Pillow e ffmpeg.

Mapas do dia e das nuvens da Terra, da Lua, de Marte, Júpiter, Saturno, Urano e Netuno: [Solar System Scope](https://www.solarsystemscope.com/textures/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br), reduzidos e recomprimidos. Luzes noturnas, nuvens e solo do Brasil, Via Láctea e relevo da Lua e de Marte: NASA. Estrelas: catálogo Yale Bright Star.

---

## 🚪 Corredor

A cena 3D de `dreamer.html` fica em `Assets/Dreamer`:

- `cena.js`: arquivo que o site carrega, gerado a partir de `Fonte/`. Não editar direto.
- `Fonte/`: código da cena. Depois de mudar algo, rodar `node Assets/Dreamer/Fonte/gerar.mjs`.
- `fragmentos.json`: os textos. O campo `at` diz em que ponto do corredor o objeto fica; um texto novo sem objeto próprio vira uma folha presa na parede.
- `audio/`: as músicas e o tempo de cada verso e de cada palavra. `porta.mp3` reúne os sons da porta do fim, já cortados um a um; o instante de cada um está em `Fonte/efeitos.js`.
- `Materiais/`: superfícies e objetos (em `leve/`, as superfícies com metade do lado, usadas no celular), gerados por `python Assets/Dreamer/Fonte/materiais.py` e depois `node Assets/Dreamer/Fonte/modelos.mjs`.
- `Materiais/luz_parede.avif` e `luz_piso.avif`: a luz do corredor antes da mudança, calculada por `node Assets/Dreamer/Fonte/luz/assar.mjs`. Só precisa ser refeita quando mudam as portas, as peças ou as medidas dele.
- `Materiais/desenho_porta.avif`: o desenho do papel que sai por baixo da porta, gerado por `node Assets/Dreamer/Fonte/Desenho/desenho.mjs` (pede o ffmpeg).

As ferramentas (three.js 0.188.0, esbuild 0.28.2, three-mesh-bvh 0.10.1, glTF Transform e meshoptimizer, do npm) e os originais também ficam em `.cache/`. As imagens pedem Python com Pillow 11.3 ou mais novo.

Superfícies, objetos e luz ambiente: [Poly Haven](https://polyhaven.com), CC0, reduzidos e recomprimidos. A lista de nomes está em `Fonte/materiais.py`.

---

## 💀 Disclaimer

Este arquivo representa uma coleção pessoal de experiências e não tem pretensões além de preservar e compartilhar momentos que ressoaram através das dimensões do tempo e espaço.

*"You see it too? For me, it's always like this."*

---

<div align="center">
  <sub>Built in the fog • Maintained in the silence • Experienced in the unknown</sub>
</div>
