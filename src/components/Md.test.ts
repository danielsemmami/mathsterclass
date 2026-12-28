import { describe, expect, it } from 'vitest'
import { avanzi } from './Md'

describe('testi con grassetto e corsivo', () => {
  it('capisce il grassetto dentro il corsivo e il contrario', () => {
    expect(avanzi('*quante volte ho **sottratto** la riga*')).not.toContain('*')
    expect(avanzi('**una *parola* qui** e ~A * B~ e $a*b$')).not.toContain('*')
    expect(avanzi('un * da solo')).toContain('*')
  })
})
