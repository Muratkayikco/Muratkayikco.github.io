import { createContext, useContext } from 'react'
import rosetta from 'rosetta'
import { en } from './en'
import { tr, type Dictionary } from './tr'

export type Lang = 'tr' | 'en'
export const LANGS: Lang[] = ['tr', 'en']

/** 'home.intro' gibi yazılan anahtarların tipi, yanlış yazılırsa derleme durur */
type Path<T> = {
  [K in keyof T & string]: T[K] extends readonly unknown[] | string
    ? K
    : K | `${K}.${Path<T[K]>}`
}[keyof T & string]
type Value<T, P extends string> = P extends `${infer K}.${infer R}`
  ? K extends keyof T ? Value<T[K], R> : never
  : P extends keyof T ? T[P] : never

const dictionary = rosetta<Dictionary>({ tr, en })

export function translate<P extends Path<Dictionary>>(lang: Lang, key: P) {
  return dictionary.t(key, undefined, lang) as unknown as Value<Dictionary, P>
}

export const LangContext = createContext<Lang>('tr')
export const useLang = () => useContext(LangContext)

export function useT() {
  const lang = useLang()
  return <P extends Path<Dictionary>>(key: P) => translate(lang, key)
}
