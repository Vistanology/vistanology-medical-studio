# Vistanology Medical Studio — Shortlist de assets 3D

Validado em 27/11/2026. Esta lista registra pesquisa e licenças verificadas. Coração, cérebro, ultrassom e maca já integram demonstrações via Sketchfab sob demanda; os arquivos GLB ainda não foram baixados ou validados localmente.

## Seleção recomendada

| Uso | Asset | Autor | Licença | Geometria | Texturas / materiais | Animação | Situação |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Hero anatômico principal | Realistic Human Heart | neshallads | CC BY 4.0 | 22.562 faces; 11.281 vértices | 4 / 1 | Não | Embed e pôster integrados; GLB local ainda não validado |
| Alternativa anatômica premium | Skull downloadable | martinjario | CC BY 4.0 | 31.016 faces; 15.572 vértices | 3 / 1 | Não | Pôster local disponível; embed não usado na V1 |
| Demonstração neurológica | Human brain, Cerebrum & Brainstem | FrankJohansson | CC BY 4.0 | 45.296 faces; 22.650 vértices | 5 / 1 | Não | Embed e pôster integrados; GLB local ainda não validado |
| Cena clínica | Ultrasound Machine | Liuuzaki | CC BY 4.0 | 75.691 faces; 39.759 vértices | 24 / 6 | Não | Embed e pôster integrados; GLB local ainda não validado |
| Cena clínica | Medical Examination Bed - Game Ready Asset | INGSOC1984 | CC BY 4.0 | 39.881 faces; 20.243 vértices | 1 / 5 | Não | Embed e pôster integrados; GLB local ainda não validado |
| Anatomia de alta densidade, opcional | Anatomically Correct Human Heart | Pigcraft | CC BY 4.0 | 1.000.048 faces; 499.990 vértices | 4 / 1 | Não | Exige redução de malha e orçamento mobile antes de uso |

### Direção visual

- Usar o coração de **neshallads** como objeto principal: é realista, tem boa definição de vasos e superfície, e é muito mais leve que as alternativas de escaneamento.
- Usar o **crânio** como segunda identidade anatômica ou em uma demonstração por especialidade.
- Usar o **cérebro de FrankJohansson** para uma experiência educacional de neurociência. A prévia tem sulcos, tronco e volume mais convincentes que a alternativa NIH que apresentou bloqueio de download.
- Usar **ultrassom + maca** para montar uma cena clínica coerente, mas não substituir retratos profissionais por personagens 3D genéricos.
- Não usar o médico em T-pose como hero. A demonstração precisa de fotografia profissional, identidade e contexto clínico reais ou fictícios claramente apresentados como demo.

## Fontes e licenças

### Realistic Human Heart

- Página: https://sketchfab.com/3d-models/realistic-human-heart-3f8072336ce94d18b3d0d055a1ece089
- API: https://api.sketchfab.com/v3/models/3f8072336ce94d18b3d0d055a1ece089
- Licença: https://creativecommons.org/licenses/by/4.0/
- Crédito sugerido: “Realistic Human Heart”, de neshallads, licenciado sob CC BY 4.0. Fonte: Sketchfab. Adaptações: indicar quais foram feitas.

### Skull downloadable

- Página: https://sketchfab.com/3d-models/skull-downloadable-1a9db900738d44298b0bc59f68123393
- API: https://api.sketchfab.com/v3/models/1a9db900738d44298b0bc59f68123393
- Licença: https://creativecommons.org/licenses/by/4.0/
- Crédito sugerido: “Skull downloadable”, de martinjario, licenciado sob CC BY 4.0. Fonte: Sketchfab. Adaptações: indicar quais foram feitas.

### Human brain, Cerebrum & Brainstem

- Página: https://sketchfab.com/3d-models/human-brain-cerebrum-brainstem-0aa0e33c5c854d1bab7bac9e1c7acaec
- API: https://api.sketchfab.com/v3/models/0aa0e33c5c854d1bab7bac9e1c7acaec
- Licença: https://creativecommons.org/licenses/by/4.0/
- Crédito sugerido: “Human brain, Cerebrum & Brainstem”, de FrankJohansson, licenciado sob CC BY 4.0. Fonte: Sketchfab. Adaptações: indicar quais foram feitas.

### Ultrasound Machine

- Página: https://sketchfab.com/3d-models/ultrasound-machine-0d4593f431f94de9a94815ec2c7715e9
- API: https://api.sketchfab.com/v3/models/0d4593f431f94de9a94815ec2c7715e9
- Licença: https://creativecommons.org/licenses/by/4.0/
- A descrição do autor também informa uso sem necessidade de atribuição; manter o crédito por prudência e rastreabilidade.

### Medical Examination Bed - Game Ready Asset

- Página: https://sketchfab.com/3d-models/medical-examination-bed-game-ready-asset-6e27dde82d9c4af5b0b3fd03ce01ae58
- API: https://api.sketchfab.com/v3/models/6e27dde82d9c4af5b0b3fd03ce01ae58
- Licença: https://creativecommons.org/licenses/by/4.0/

### Anatomically Correct Human Heart

- Página: https://sketchfab.com/3d-models/anatomically-correct-human-heart-54fa880728d14c11afff78be8721620a
- API: https://api.sketchfab.com/v3/models/54fa880728d14c11afff78be8721620a
- Licença: https://creativecommons.org/licenses/by/4.0/

## Validação técnica pendente

Os downloads do Sketchfab exigem autenticação. Portanto, licença, geometria e disponibilidade foram verificadas pela API e pela página pública, mas os arquivos finais ainda precisam ser baixados e validados localmente.

Checklist obrigatório antes de integrar:

1. Obter os arquivos originais e registrar data, autor, licença e URL.
2. Confirmar formato GLB/glTF ou converter FBX/OBJ/Blend.
3. Validar cabeçalho GLB, JSON glTF, buffers, imagens, malhas, materiais e texturas.
4. Conferir escala, orientação, normais, UVs e possíveis geometrias vazias.
5. Gerar versões WebP/AVIF e KTX2 quando a aplicação suportar; limitar texturas a 1024 px no caminho inicial.
6. Aplicar Draco ou Meshopt e medir o peso real após compressão.
7. Criar pôster estático e carregar o 3D sob demanda.
8. Testar dispositivos móveis, teclado, `prefers-reduced-motion`, foco visível e fallback sem WebGL.
9. Incluir créditos acessíveis no produto, não apenas em comentários do código.
10. Revisão clínica antes de apresentar qualquer anatomia como referência diagnóstica ou educacional séria.

## Alternativas avaliadas e não selecionadas

- **NIH Heart, Male**: CC BY 4.0, mas a prévia é estilizada demais. O link que parecia ser GLB entregou um PNG; o arquivo foi renomeado para `.research/nih-heart-preview.png`.
- **Human Heart, Thunk3D**: CC BY 4.0, 1.120.776 faces e 560.319 vértices; interessante como scan, porém pesado demais para o caminho inicial sem otimização.
- **Brain - Left Hemisphere, NIH 3D**: domínio público, mas a URL S3 retornou HTTP 403 durante a validação. Não usar até conseguir um arquivo íntegro e acessível.
- **Doctor, Nasser**: CC BY 4.0, com uma animação, mas a pose T e a aparência genérica não atendem ao padrão premium.
- **Poly Pizza Doctor**: CC BY 3.0 e leve, mas com apenas 264 triângulos; serve apenas como personagem coadjuvante estilizado.
- **Quaternius Ultimate Animated Character Pack**: CC0, mas exige conversão e a adequação a um médico profissional não foi comprovada.
- Assets pagos, CC BY-NC, CC BY-ND ou com licença ambígua foram descartados.
