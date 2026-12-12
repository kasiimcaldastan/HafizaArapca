import { useCallback, useEffect, useMemo, useState } from 'react'
import useSwipe from './useSwipe.js'

const STORAGE_KEY = 'hafiza-arapca-progress'
const TOTAL_CARDS = 3

function fetchLevels() {
  return fetch(import.meta.env.BASE_URL + 'data.json').then((r) => {
    if (!r.ok) throw new Error('data.json yüklenemedi: ' + r.status)
    return r.json()
  })
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    /* kota dolu olabilir, sessizce yut */
  }
}

function Story({ text }) {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return (
    <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="text-teal-700 font-semibold">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </p>
  )
}

function LevelCard({ level, lastPosition, wordCount, onOpen }) {
  const progress = lastPosition ? `Kaldığın yer: ${lastPosition} / ${wordCount}` : 'Henüz başlamadın'
  return (
    <button
      onClick={() => onOpen(level.level)}
      className="w-full text-left bg-white rounded-2xl shadow-sm hover:shadow-md border border-slate-200 p-5 sm:p-6 transition-shadow active:scale-[0.99] flex items-center gap-4"
    >
      <span className="shrink-0 w-14 h-14 rounded-xl bg-teal-600 text-white flex items-center justify-center text-2xl font-bold">
        {level.level}
      </span>
      <span className="flex-1 min-w-0">
        <span className="block font-bold text-lg text-slate-900">{level.title}</span>
        <span className="block text-sm text-slate-500 truncate">
          {level.description} · {wordCount} fiil
        </span>
        <span className={`block text-xs mt-1 font-medium ${lastPosition ? 'text-amber-600' : 'text-slate-400'}`}>
          {progress}
        </span>
      </span>
      <span className="shrink-0 text-slate-300 text-2xl">›</span>
    </button>
  )
}

function Card1({ word }) {
  return (
    <div className="flex flex-col items-center text-center gap-4">
      <p className="font-arabic text-slate-900 leading-[2.2] text-[clamp(2.75rem,12vw,4.25rem)] pt-2 pb-1" lang="ar" dir="rtl">
        {word.arabic}
      </p>
      <p className="text-xl font-semibold text-teal-700">{word.transliteration}</p>
      <p className="text-lg text-slate-600">{word.meaning}</p>
      <div className="mt-2 w-full max-w-xs rounded-xl border-2 border-dashed border-amber-400 bg-amber-50 px-4 py-3">
        <p className="text-xs uppercase tracking-wide text-amber-600 font-semibold mb-1">Çağrışım kelimesi</p>
        <p className="text-2xl font-bold text-amber-800">{word.keyword}</p>
      </div>
    </div>
  )
}

function Card2({ word }) {
  return (
    <div className="flex flex-col items-center text-center gap-4">
      <img
        src={word.imageUrl}
        alt={`${word.transliteration} hikaye görseli`}
        className="w-full max-w-sm rounded-xl border border-slate-200"
      />
      <Story text={word.story} />
    </div>
  )
}

function Card3({ word }) {
  return (
    <div className="flex flex-col items-center text-center gap-4">
      <div className="verse-panel w-full">
        <p className="font-arabic text-slate-900 leading-[2.35] text-[clamp(1.75rem,6.5vw,2.25rem)]" lang="ar" dir="rtl">
          {word.verseArabic}
        </p>
      </div>
      <p className="text-base sm:text-lg text-slate-600">{word.verseTurkish}</p>
      <p className="text-sm font-semibold text-teal-700 bg-teal-50 rounded-full px-4 py-1">
        {word.verseReference}
      </p>
    </div>
  )
}

const CARD_LABELS = ['Tanıma ve Çağrışım', 'Görsel ve Hikaye', "Kur'an'da Kullanımı"]

const STEP_LABELS = ['Sonraki', 'Sonraki', 'Sonraki Kelime']

function WordCards({ word, index, total, cardStep, onHome, onNext, onBack }) {
  useSwipe(onNext, onBack)
  const isLastWord = index === total - 1
  const stepLabel = STEP_LABELS[cardStep]

  return (
    <div className="min-h-dvh flex flex-col">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center gap-3">
          <button onClick={onHome} className="text-slate-500 hover:text-slate-800 font-medium text-sm flex items-center gap-1">
            ← Ana Sayfa
          </button>
          <div className="flex-1" />
          <span className="text-sm font-semibold text-slate-600 tabular-nums">
            {index + 1} / {total}
          </span>
        </div>
        <div className="h-1.5 bg-slate-100">
          <div
            className="h-full bg-teal-600 transition-all duration-300"
            style={{ width: `${((index * TOTAL_CARDS + cardStep + 1) / (total * TOTAL_CARDS)) * 100}%` }}
          />
        </div>
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
          {cardStep + 1}. Kart · {CARD_LABELS[cardStep]}
        </p>
        {cardStep === 0 && <Card1 word={word} />}
        {cardStep === 1 && <Card2 word={word} />}
        {cardStep === 2 && <Card3 word={word} />}
      </main>

      <footer className="sticky bottom-0 bg-white/80 backdrop-blur border-t border-slate-200">
        <div className="max-w-2xl mx-auto px-4 py-3 flex gap-2">
          <button
            onClick={onBack}
            className="px-4 py-2.5 rounded-xl font-medium text-slate-600 hover:bg-slate-100 text-sm"
          >
            ← Geri
          </button>
          <button
            onClick={onNext}
            className="flex-1 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-semibold transition-colors"
          >
            {isLastWord && cardStep === 2 ? 'Seviyeyi Bitir' : stepLabel + ' →'}
          </button>
        </div>
      </footer>
    </div>
  )
}

function CompleteModal({ levelTitle, wordCount, onClose }) {
  return (
    <div className="fixed inset-0 z-20 bg-slate-900/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-sm w-full text-center shadow-xl">
        <div className="text-5xl mb-3">🎉</div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">Tebrikler!</h2>
        <p className="text-slate-600 mb-6">
          {levelTitle} içindeki {wordCount} fiili tamamladınız.
        </p>
        <button
          onClick={onClose}
          className="w-full px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold"
        >
          Ana Sayfaya Dön
        </button>
      </div>
    </div>
  )
}

export default function App() {
  const [levels, setLevels] = useState(null)
  const [error, setError] = useState(null)
  const [view, setView] = useState({ page: 'home' })
  const [progress, setProgress] = useState(loadProgress)
  const [showComplete, setShowComplete] = useState(null)

  useEffect(() => {
    fetchLevels().then(setLevels).catch((e) => setError(e.message))
  }, [])

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  const words = useMemo(() => {
    if (view.page !== 'study') return []
    const level = levels?.levels.find((l) => l.level === view.level)
    return level ? level.words : []
  }, [levels, view])

  const openLevel = useCallback(
    (levelNumber, wordIndex = null) => {
      const startIndex = wordIndex ?? progress[levelNumber]?.wordIndex ?? 0
      setView({ page: 'study', level: levelNumber, wordIndex: startIndex, cardStep: 0 })
      setProgress((p) => ({ ...p, [levelNumber]: { wordIndex: startIndex, cardStep: 0 } }))
    },
    [progress],
  )

  const goHome = useCallback(() => {
    setView({ page: 'home' })
    setShowComplete(null)
  }, [])

  const next = useCallback(() => {
    if (view.page !== 'study') return
    if (view.cardStep < TOTAL_CARDS - 1) {
      setView({ ...view, cardStep: view.cardStep + 1 })
      return
    }
    if (view.wordIndex < words.length - 1) {
      const nextIndex = view.wordIndex + 1
      setView({ ...view, wordIndex: nextIndex, cardStep: 0 })
      setProgress((p) => ({ ...p, [view.level]: { wordIndex: nextIndex, cardStep: 0 } }))
      return
    }
    setShowComplete(view.level)
    setProgress((p) => ({ ...p, [view.level]: { wordIndex: 0, cardStep: 0 } }))
  }, [words.length, view])

  const back = useCallback(() => {
    if (view.page !== 'study') return
    if (view.cardStep > 0) {
      setView({ ...view, cardStep: view.cardStep - 1 })
      return
    }
    if (view.wordIndex > 0) {
      setView({ ...view, wordIndex: view.wordIndex - 1, cardStep: TOTAL_CARDS - 1 })
    }
  }, [view])

  // Android geri tuşu köprüsü (APK kabuğu window.__onAndroidBack çağırır).
  useEffect(() => {
    window.__onAndroidBack = () => {
      if (showComplete !== null) {
        goHome()
        return true
      }
      if (view.page === 'study') {
        if (view.cardStep > 0) back()
        else goHome()
        return true
      }
      return false
    }
    return () => {
      delete window.__onAndroidBack
    }
  }, [view, showComplete, back, goHome])

  if (error) {
    return (
      <div className="min-h-dvh flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl border border-red-200 p-6 max-w-sm text-center">
          <p className="text-red-600 font-semibold mb-2">Veri yüklenemedi</p>
          <p className="text-sm text-slate-500">{error}</p>
        </div>
      </div>
    )
  }

  if (!levels) {
    return (
      <div className="min-h-dvh flex items-center justify-center">
        <p className="text-slate-400 animate-pulse">Yükleniyor…</p>
      </div>
    )
  }

  if (view.page === 'study' && words.length > 0) {
    const word = words[view.wordIndex]
    const level = levels.levels.find((l) => l.level === view.level)
    return (
      <>
        <WordCards
          key={`${view.level}-${view.wordIndex}-${view.cardStep}`}
          word={word}
          index={view.wordIndex}
          total={words.length}
          cardStep={view.cardStep}
          onHome={goHome}
          onNext={next}
          onBack={back}
        />
        {showComplete === view.level && (
          <CompleteModal
            levelTitle={level.title}
            wordCount={words.length}
            onClose={goHome}
          />
        )}
      </>
    )
  }

  return (
    <div className="min-h-dvh">
      <header className="bg-teal-700 text-white">
        <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12">
          <h1 className="text-2xl sm:text-3xl font-bold">Hafıza Arapça</h1>
          <p className="mt-1 text-teal-100 text-sm sm:text-base">
            Kur'an fiillerini çağrışım tekniğiyle kalıcı öğren
          </p>
        </div>
      </header>
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-3">
        {levels.levels.map((level) => (
          <LevelCard
            key={level.level}
            level={level}
            wordCount={level.words.length}
            lastPosition={progress[level.level]?.wordIndex || 0}
            onOpen={openLevel}
          />
        ))}
      </main>
      <footer className="max-w-2xl mx-auto px-4 pb-8 text-center text-xs text-slate-400">
        İpucu: Kartlar arasında kaydırabilir, ok tuşlarını veya butonları kullanabilirsin.
      </footer>
    </div>
  )
}
