class AbrigoAnimais {

  constructor() {
    this.animais = {
      'Rex': { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      'Mimi': { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      'Fofo': { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      'Zero': { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      'Bola': { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      'Bebe': { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      'Loco': { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };
    
    this.brinquedosValidos = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const brinquedos1 = brinquedosPessoa1.split(',').map(b => b.trim());
    const brinquedos2 = brinquedosPessoa2.split(',').map(b => b.trim());
    const animaisOrdem = ordemAnimais.split(',').map(a => a.trim());
    
    const validacao = this.validarEntrada(brinquedos1, brinquedos2, animaisOrdem);
    if (validacao.erro) {
      return validacao;
    }
    
    const resultado = [];
    const adocoesPessoa1 = [];
    const adocoesPessoa2 = [];
    
    for (const nomeAnimal of animaisOrdem) {
      const animal = this.animais[nomeAnimal];
      let destino = 'abrigo';
      
      if (nomeAnimal === 'Loco') {
        const temSkate1 = brinquedos1.includes('SKATE');
        const temRato1 = brinquedos1.includes('RATO');
        const temSkate2 = brinquedos2.includes('SKATE');
        const temRato2 = brinquedos2.includes('RATO');
        
        const match1 = (temSkate1 && temRato1);
        const match2 = (temSkate2 && temRato2);
        
        if (match1 && match2) {
          destino = 'abrigo';
        } else if (match1 && adocoesPessoa1.length < 3 && adocoesPessoa1.length > 0) {
          destino = 'pessoa 1';
          adocoesPessoa1.push(nomeAnimal);
        } else if (match2 && adocoesPessoa2.length < 3 && adocoesPessoa2.length > 0) {
          destino = 'pessoa 2';
          adocoesPessoa2.push(nomeAnimal);
        }
      } else {
        const match1 = this.verificarCompatibilidade(animal.brinquedos, brinquedos1);
        const match2 = this.verificarCompatibilidade(animal.brinquedos, brinquedos2);
        
        if (match1 && match2) {
          destino = 'abrigo';
        } else if (match1 && adocoesPessoa1.length < 3) {
          if (animal.tipo === 'gato' && this.temGatoNaLista(adocoesPessoa1)) {
            destino = 'abrigo';
          } else {
            destino = 'pessoa 1';
            adocoesPessoa1.push(nomeAnimal);
          }
        } else if (match2 && adocoesPessoa2.length < 3) {
          if (animal.tipo === 'gato' && this.temGatoNaLista(adocoesPessoa2)) {
            destino = 'abrigo';
          } else {
            destino = 'pessoa 2';
            adocoesPessoa2.push(nomeAnimal);
          }
        }
      }
      
      resultado.push(`${nomeAnimal} - ${destino}`);
    }
    
    resultado.sort();
    return { lista: resultado };
  }
  
  validarEntrada(brinquedos1, brinquedos2, animais) {
    for (const brinquedo of brinquedos1) {
      if (!this.brinquedosValidos.includes(brinquedo)) {
        return { erro: 'Brinquedo inválido' };
      }
    }
    
    for (const brinquedo of brinquedos2) {
      if (!this.brinquedosValidos.includes(brinquedo)) {
        return { erro: 'Brinquedo inválido' };
      }
    }
    
    const brinquedosUnicos1 = new Set(brinquedos1);
    if (brinquedosUnicos1.size !== brinquedos1.length) {
      return { erro: 'Brinquedo inválido' };
    }
    
    const brinquedosUnicos2 = new Set(brinquedos2);
    if (brinquedosUnicos2.size !== brinquedos2.length) {
      return { erro: 'Brinquedo inválido' };
    }
    
    const animaisUnicos = new Set(animais);
    
    for (const animal of animais) {
      if (!this.animais[animal]) {
        return { erro: 'Animal inválido' };
      }
    }
    
    if (animaisUnicos.size !== animais.length) {
      return { erro: 'Animal inválido' };
    }
    
    return { erro: null };
  }
  
  verificarCompatibilidade(brinquedosAnimal, brinquedosPessoa) {
    let indicePessoa = 0;
    
    for (const brinquedoNecessario of brinquedosAnimal) {
      let encontrado = false;
      
      for (let i = indicePessoa; i < brinquedosPessoa.length; i++) {
        if (brinquedosPessoa[i] === brinquedoNecessario) {
          indicePessoa = i + 1;
          encontrado = true;
          break;
        }
      }
      
      if (!encontrado) {
        return false;
      }
    }
    
    return true;
  }
  
  temGatoNaLista(listaAnimais) {
    return listaAnimais.some(nomeAnimal => this.animais[nomeAnimal].tipo === 'gato');
  }
}

export { AbrigoAnimais as AbrigoAnimais };
