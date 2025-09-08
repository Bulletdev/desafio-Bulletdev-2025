import { AbrigoAnimais } from "./abrigo-animais.js";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve rejeitar brinquedo duplicado na mesma pessoa', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,RATO', 'BOLA', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
  });

  test('Deve rejeitar animal duplicado', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'LASER', 'Rex,Rex');
    expect(resultado.erro).toBe('Animal inválido');
  });

  test('Gatos não devem dividir brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,RATO,LASER', 'NOVELO', 'Mimi,Zero');
    expect(resultado.lista[0]).toBe('Mimi - pessoa 1');
    expect(resultado.lista[1]).toBe('Zero - abrigo');
  });

  test('Loco deve ir com quem tem SKATE e RATO e já tem outro animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA,SKATE', 'NOVELO', 'Rex,Loco');
    expect(resultado.lista[0]).toBe('Loco - pessoa 1');
    expect(resultado.lista[1]).toBe('Rex - pessoa 1');
  });

  test('Loco não deve ir se não tiver companhia', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('SKATE,RATO', 'NOVELO', 'Loco');
    expect(resultado.lista[0]).toBe('Loco - abrigo');
  });

  test('Animal sem compatibilidade deve ficar no abrigo', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('NOVELO', 'CAIXA', 'Rex');
    expect(resultado.lista[0]).toBe('Rex - abrigo');
  });

  test('Deve testar todos os cenários de validação', () => {
    const resultado1 = new AbrigoAnimais().encontraPessoas('BOLA,BOLA', 'LASER', 'Rex');
    expect(resultado1.erro).toBe('Brinquedo inválido');
    
    const resultado2 = new AbrigoAnimais().encontraPessoas('RATO', 'LASER,LASER', 'Rex');
    expect(resultado2.erro).toBe('Brinquedo inválido');
    
    const resultado3 = new AbrigoAnimais().encontraPessoas('INVALIDO', 'LASER', 'Rex');
    expect(resultado3.erro).toBe('Brinquedo inválido');
    
    const resultado4 = new AbrigoAnimais().encontraPessoas('RATO', 'INVALIDO', 'Rex');
    expect(resultado4.erro).toBe('Brinquedo inválido');
  });

});
