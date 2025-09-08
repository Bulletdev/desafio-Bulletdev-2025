# Documentação da Implementação - Abrigo de Animais

## Visão Geral

Este projeto implementa um sistema de adoção para um abrigo de animais, onde pessoas são pareadas com animais baseado em suas preferências de brinquedos e regras específicas de compatibilidade

tambem notei que o test estava referenciando o codigo principal sem .js retornando erro inicialmente

os testes iniciais so cobriam 80% dos casos, implementei mais alguns para casos mais especificos

## Estrutura do Projeto

```
src/
├── abrigo-animais.js       
└── abrigo-animais.test.js  
```

## Regras de Negócio Implementadas

### 1. Compatibilidade de Brinquedos
- **Regra**: Animal vai para pessoa que mostrar todos seus brinquedos favoritos na ordem desejada
- **Implementação**: Método `verificarCompatibilidade()` valida se a pessoa tem todos os brinquedos do animal na ordem correta
- **Flexibilidade**: Pessoa pode intercalar outros brinquedos, desde que mantenha a ordem desejada pelo animal

### 2. Regra de Exclusividade para Gatos
- **Regra**: Gatos não dividem seus brinquedos
- **Implementação**: Método `temGatoNaLista()` verifica se pessoa já tem gato antes de adotar outro
- **Localização**: `src/abrigo-animais.js:61, 68`

### 3. Regra de Conflito
- **Regra**: Se ambas pessoas têm condições de adoção, animal fica no abrigo
- **Implementação**: Lógica em `encontraPessoas()` verifica compatibilidade com ambas pessoas
- **Localização**: `src/abrigo-animais.js:44, 57`

### 4. Limite de Adoções
- **Regra**: Pessoa não pode levar mais de três animais
- **Implementação**: Arrays `adocoesPessoa1` e `adocoesPessoa2` controlam contador
- **Localização**: `src/abrigo-animais.js:46, 49, 59, 66`

### 5. Regra Especial do Loco (Jabuti)
- **Regra**: Não se importa com ordem dos brinquedos, mas precisa de companhia
- **Implementação**: Lógica específica para verificar presença de SKATE e RATO
- **Condições**: 
  - Pessoa deve ter ambos brinquedos (SKATE, RATO)
  - Pessoa deve já ter pelo menos um animal adotado
- **Localização**: `src/abrigo-animais.js:35-52`

## Estrutura de Dados

### Animais Cadastrados
```javascript
this.animais = {
  'Rex': { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
  'Mimi': { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
  'Fofo': { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
  'Zero': { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
  'Bola': { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
  'Bebe': { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
  'Loco': { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
};
```

### Brinquedos Válidos
```javascript
this.brinquedosValidos = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];
```

## Métodos Principais

### `encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais)`
- **Função**: Método principal que executa o algoritmo de pareamento
- **Entrada**: Strings separadas por vírgula
- **Saída**: Objeto com lista ordenada alfabeticamente ou erro
- **Validação**: Chama `validarEntrada()` antes do processamento

### `validarEntrada(brinquedos1, brinquedos2, animais)`
- **Função**: Valida entrada do usuário
- **Validações**:
  - Brinquedos devem estar na lista de válidos
  - Sem brinquedos duplicados na mesma pessoa
  - Animais devem existir no sistema
  - Sem animais duplicados na lista

### `verificarCompatibilidade(brinquedosAnimal, brinquedosPessoa)`
- **Função**: Verifica se pessoa tem brinquedos do animal na ordem correta
- **Algoritmo**: Busca sequencial mantendo índice para preservar ordem
- **Flexibilidade**: Permite intercalar outros brinquedos

### `temGatoNaLista(listaAnimais)`
- **Função**: Verifica se pessoa já tem gato adotado
- **Uso**: Implementa regra de exclusividade para gatos

## Algoritmo de Decisão

```
Para cada animal na ordem especificada:
  1. Se animal = "Loco":
     - Verificar se pessoa tem SKATE e RATO
     - Verificar se pessoa já tem outro animal
     - Aplicar regras de conflito e limite
  
  2. Senão:
     - Verificar compatibilidade de brinquedos
     - Se gato: verificar regra de exclusividade
     - Aplicar regras de conflito e limite
  
  3. Determinar destino (pessoa 1, pessoa 2, ou abrigo)
  4. Adicionar resultado à lista
```

## Tratamento de Erros

### Casos de Erro Implementados
- **"Animal inválido"**: Animal não existe ou duplicado na lista
- **"Brinquedo inválido"**: Brinquedo não existe ou duplicado na mesma pessoa

### Validações de Entrada
- Brinquedos duplicados são permitidos entre pessoas diferentes
- Animais duplicados não são permitidos
- Brinquedos inválidos são rejeitados

## Formato de Saída

### Caso de Sucesso
```javascript
{
  lista: [
    'Fofo - abrigo',
    'Rex - pessoa 1'
  ]
}
```

### Caso de Erro
```javascript
{
  erro: 'Animal inválido'
}
```

## Cobertura de Testes


- **Cobertura de Funções**: 100%
- **Total de Testes**: 10 testes passando

### Cenários Testados
1. Validação de animal inválido
2. Adoção simples com compatibilidade
3. Intercalação de brinquedos
4. Brinquedos duplicados na mesma pessoa
5. Animais duplicados
6. Regra de gatos não dividirem
7. Regra especial do Loco com companhia
8. Loco sem companhia
9. Animal sem compatibilidade
10. Cenários de validação completos


## Considerações de Design

### Pontos Fortes
- **Modularização**: Métodos bem definidos e responsabilidades claras
- **Validação Robusta**: Entrada é validada antes do processamento
- **Flexibilidade**: Sistema permite intercalação de brinquedos
- **Extensibilidade**: Fácil adicionar novos animais ou brinquedos

### Possíveis Melhorias
- Parametrização do limite de 3 animais por pessoa
- Configuração externa para lista de animais e brinquedos
- Logs mais detalhados para debug
- Interface para cadastro dinâmico de animais

## Como Executar

```bash
# Instalar dependências
npm install

# Executar testes
npm test

# Exemplo de uso
const abrigo = new AbrigoAnimais();
const resultado = abrigo.encontraPessoas('RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
console.log(resultado);
```