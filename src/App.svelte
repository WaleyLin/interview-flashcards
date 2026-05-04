<script>
  import { onMount } from 'svelte'
  import {
    progress, markCard, resetProgress, startStudy,
    activeCategory, activeDifficulty, currentView,
    studyQueue, currentCardIndex, showAnswer
  } from './lib/store.js'
  import { questions, categories } from './lib/questions.js'

  let prog = {}
  progress.subscribe(v => prog = v)

  let cat = 'all'
  activeCategory.subscribe(v => cat = v)

  let diff = 'all'
  activeDifficulty.subscribe(v => diff = v)

  let view = 'home'
  currentView.subscribe(v => view = v)

  let queue = []
  studyQueue.subscribe(v => queue = v)

  let cardIdx = 0
  currentCardIndex.subscribe(v => cardIdx = v)

  let revealed = false
  showAnswer.subscribe(v => revealed = v)

  // ── COMPUTED ──────────────────────────────────────────────────────────────

  $: currentCard = queue[cardIdx] || null

  $: totalCards = questions.length
  $: reviewedCards = Object.keys(prog).filter(id => prog[id]?.lastReviewed).length

  $: dueToday = questions.filter(q => {
    const p = prog[q.id]
    if (!p?.nextDue) return true
    return new Date(p.nextDue) <= new Date()
  }).length

  $: statsPerCategory = categories.map(c => {
    const catQs = questions.filter(q => q.category === c.id)
    const reviewed = catQs.filter(q => prog[q.id]?.lastReviewed).length
    return { ...c, total: catQs.length, reviewed }
  })

  $: totalCorrect = Object.values(prog).reduce((a, p) => a + (p?.correct || 0), 0)
  $: totalIncorrect = Object.values(prog).reduce((a, p) => a + (p?.incorrect || 0), 0)
  $: accuracy = totalCorrect + totalIncorrect > 0
    ? Math.round((totalCorrect / (totalCorrect + totalIncorrect)) * 100)
    : 0

  // ── ACTIONS ───────────────────────────────────────────────────────────────

  function handleStart() {
    startStudy(cat, diff, prog)
  }

  function handleReveal() {
    showAnswer.set(true)
  }

  function handleAnswer(correct) {
    if (!currentCard) return
    markCard(currentCard.id, correct)
    showAnswer.set(false)
    if (cardIdx + 1 >= queue.length) {
      currentView.set('done')
    } else {
      currentCardIndex.update(i => i + 1)
    }
  }

  function handleReset() {
    if (confirm('Reset all progress? This cannot be undone.')) {
      resetProgress()
    }
  }

  function getDifficultyColor(d) {
    return d === 'easy' ? '#22c55e' : d === 'medium' ? '#f59e0b' : '#ef4444'
  }

  function getCategoryMeta(id) {
    return categories.find(c => c.id === id) || { label: id, icon: '?', color: '#888' }
  }

  function getStreakLevel(intervalIndex) {
    if (!intervalIndex) return 0
    return Math.min(intervalIndex, 5)
  }

  // ── KEYBOARD ──────────────────────────────────────────────────────────────
  function handleKey(e) {
    if (view !== 'study') return
    if (e.key === ' ' && !revealed) { e.preventDefault(); handleReveal() }
    if (e.key === 'ArrowRight' && revealed) handleAnswer(true)
    if (e.key === 'ArrowLeft' && revealed) handleAnswer(false)
  }
</script>

<svelte:window on:keydown={handleKey} />

<div class="app">

  <!-- ── NAV ─────────────────────────────────────────────────────────── -->
  <nav>
    <div class="nav-brand">
      <span class="brand-icon">⚡</span>
      <span class="brand-name">PrepCards</span>
    </div>
    <div class="nav-links">
      <button class:active={view === 'home'} on:click={() => currentView.set('home')}>Home</button>
      <button class:active={view === 'browse'} on:click={() => currentView.set('browse')}>Browse</button>
      {#if view === 'study' || view === 'done'}
        <button on:click={() => currentView.set('home')}>← Exit</button>
      {/if}
    </div>
  </nav>

  <!-- ── HOME VIEW ───────────────────────────────────────────────────── -->
  {#if view === 'home'}
  <main class="home">

    <div class="hero">
      <div class="hero-tag">CS Interview Prep</div>
      <h1>Ace Your<br><span class="grad">Tech Interview</span></h1>
      <p class="hero-sub">Spaced repetition flashcards covering DSA, System Design, Behavioral, OS, Networking, and OOP.</p>
    </div>

    <!-- Stats Bar -->
    <div class="stats-bar">
      <div class="stat">
        <div class="stat-val">{totalCards}</div>
        <div class="stat-label">Total Cards</div>
      </div>
      <div class="stat">
        <div class="stat-val">{reviewedCards}</div>
        <div class="stat-label">Reviewed</div>
      </div>
      <div class="stat accent">
        <div class="stat-val">{dueToday}</div>
        <div class="stat-label">Due Today</div>
      </div>
      <div class="stat">
        <div class="stat-val">{accuracy}%</div>
        <div class="stat-label">Accuracy</div>
      </div>
    </div>

    <!-- Start Panel -->
    <div class="start-panel">
      <h2>Start a Session</h2>

      <div class="filter-row">
        <div class="filter-group">
          <label>Category</label>
          <div class="btn-group">
            <button class:sel={cat === 'all'} on:click={() => activeCategory.set('all')}>All</button>
            {#each categories as c}
              <button class:sel={cat === c.id} on:click={() => activeCategory.set(c.id)}>
                {c.icon} {c.label.split(' ')[0]}
              </button>
            {/each}
          </div>
        </div>

        <div class="filter-group">
          <label>Difficulty</label>
          <div class="btn-group">
            <button class:sel={diff === 'all'} on:click={() => activeDifficulty.set('all')}>All</button>
            <button class:sel={diff === 'easy'} on:click={() => activeDifficulty.set('easy')} style="--c:#22c55e">Easy</button>
            <button class:sel={diff === 'medium'} on:click={() => activeDifficulty.set('medium')} style="--c:#f59e0b">Medium</button>
            <button class:sel={diff === 'hard'} on:click={() => activeDifficulty.set('hard')} style="--c:#ef4444">Hard</button>
          </div>
        </div>
      </div>

      <button class="start-btn" on:click={handleStart}>
        Start Studying — {dueToday} card{dueToday !== 1 ? 's' : ''} due
      </button>
    </div>

    <!-- Category Progress -->
    <div class="category-grid">
      {#each statsPerCategory as c}
        <div class="cat-card" style="--cc:{c.color}">
          <div class="cat-top">
            <span class="cat-icon">{c.icon}</span>
            <span class="cat-pct">{c.total > 0 ? Math.round((c.reviewed/c.total)*100) : 0}%</span>
          </div>
          <div class="cat-name">{c.label}</div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:{c.total > 0 ? (c.reviewed/c.total)*100 : 0}%"></div>
          </div>
          <div class="cat-sub">{c.reviewed} / {c.total} reviewed</div>
        </div>
      {/each}
    </div>

    {#if reviewedCards > 0}
      <button class="reset-btn" on:click={handleReset}>Reset All Progress</button>
    {/if}

  </main>

  <!-- ── STUDY VIEW ──────────────────────────────────────────────────── -->
  {:else if view === 'study' && currentCard}
  <main class="study">

    <div class="study-header">
      <div class="study-progress-text">
        {cardIdx + 1} / {queue.length}
      </div>
      <div class="study-progress-bar">
        <div class="study-progress-fill" style="width:{((cardIdx) / queue.length) * 100}%"></div>
      </div>
    </div>

    <div class="card-wrap">
      {@const meta = getCategoryMeta(currentCard.category)}
      {@const cardProg = prog[currentCard.id]}

      <div class="card" class:flipped={revealed}>

        <!-- Card front info -->
        <div class="card-meta">
          <span class="card-cat" style="color:{meta.color}">{meta.icon} {meta.label}</span>
          <span class="card-diff" style="color:{getDifficultyColor(currentCard.difficulty)}">
            {currentCard.difficulty}
          </span>
          {#if cardProg?.intervalIndex}
            <span class="streak">🔥 {getStreakLevel(cardProg.intervalIndex)}x streak</span>
          {/if}
        </div>

        <div class="card-question">
          <div class="q-label">Question</div>
          <p>{currentCard.question}</p>
        </div>

        {#if !revealed}
          <button class="reveal-btn" on:click={handleReveal}>
            Reveal Answer
            <span class="kbd">Space</span>
          </button>
        {:else}
          <div class="card-answer">
            <div class="a-label">Answer</div>
            <p>{currentCard.answer}</p>
          </div>

          <div class="card-tags">
            {#each currentCard.tags as tag}
              <span class="tag">#{tag}</span>
            {/each}
          </div>

          <div class="answer-btns">
            <button class="ans-btn wrong" on:click={() => handleAnswer(false)}>
              <span>✗</span> Missed it
              <span class="kbd">←</span>
            </button>
            <button class="ans-btn right" on:click={() => handleAnswer(true)}>
              <span>✓</span> Got it
              <span class="kbd">→</span>
            </button>
          </div>
        {/if}

      </div>
    </div>

    <div class="study-hint">
      {#if !revealed}
        Press <kbd>Space</kbd> to reveal
      {:else}
        <kbd>←</kbd> Missed &nbsp;·&nbsp; <kbd>→</kbd> Got it
      {/if}
    </div>

  </main>

  <!-- ── DONE VIEW ───────────────────────────────────────────────────── -->
  {:else if view === 'done'}
  <main class="done">
    <div class="done-card">
      <div class="done-icon">🎉</div>
      <h2>Session Complete!</h2>
      <p>You reviewed all {queue.length} card{queue.length !== 1 ? 's' : ''} in this session.</p>
      <div class="done-stats">
        <div class="done-stat">
          <div class="done-val">{accuracy}%</div>
          <div class="done-label">Overall Accuracy</div>
        </div>
        <div class="done-stat">
          <div class="done-val">{dueToday}</div>
          <div class="done-label">Still Due Today</div>
        </div>
      </div>
      <div class="done-btns">
        <button class="start-btn" on:click={handleStart}>Study Again</button>
        <button class="outline-btn" on:click={() => currentView.set('home')}>Back Home</button>
      </div>
    </div>
  </main>

  <!-- ── BROWSE VIEW ─────────────────────────────────────────────────── -->
  {:else if view === 'browse'}
  <main class="browse">
    <h2>All Cards</h2>

    {#each categories as c}
      {@const catQs = questions.filter(q => q.category === c.id)}
      <div class="browse-section">
        <div class="browse-section-header" style="--cc:{c.color}">
          <span>{c.icon} {c.label}</span>
          <span class="browse-count">{catQs.length} cards</span>
        </div>
        <div class="browse-cards">
          {#each catQs as q}
            {@const p = prog[q.id]}
            <details class="browse-card">
              <summary>
                <span class="browse-q">{q.question}</span>
                <span class="browse-diff" style="color:{getDifficultyColor(q.difficulty)}">{q.difficulty}</span>
                {#if p?.lastReviewed}
                  <span class="browse-reviewed">✓</span>
                {/if}
              </summary>
              <div class="browse-answer">
                <p>{q.answer}</p>
                <div class="browse-tags">
                  {#each q.tags as tag}<span class="tag">#{tag}</span>{/each}
                </div>
              </div>
            </details>
          {/each}
        </div>
      </div>
    {/each}
  </main>

  {/if}

</div>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700&display=swap');

  :global(*) { margin: 0; padding: 0; box-sizing: border-box; }
  :global(body) {
    background: #0c0c14;
    color: #e2e8f0;
    font-family: 'Outfit', sans-serif;
    min-height: 100vh;
  }

  /* ── NAV ────────────────────────────────────────────────────────── */
  nav {
    position: sticky; top: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 1rem 2rem;
    background: rgba(12,12,20,0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }

  .nav-brand { display: flex; align-items: center; gap: 0.5rem; }
  .brand-icon { font-size: 1.2rem; }
  .brand-name {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.4rem;
    letter-spacing: 0.05em;
    color: #fff;
  }

  .nav-links { display: flex; gap: 0.5rem; }
  .nav-links button {
    background: none; border: none; color: #64748b;
    font-family: 'Outfit', sans-serif; font-size: 0.9rem;
    padding: 0.4rem 0.9rem; border-radius: 6px; cursor: pointer;
    transition: all 0.15s;
  }
  .nav-links button:hover { color: #e2e8f0; background: rgba(255,255,255,0.05); }
  .nav-links button.active { color: #fff; background: rgba(255,255,255,0.08); }

  /* ── HOME ───────────────────────────────────────────────────────── */
  main { max-width: 900px; margin: 0 auto; padding: 3rem 2rem 5rem; }

  .hero { text-align: center; margin-bottom: 3rem; }
  .hero-tag {
    display: inline-block;
    font-size: 0.75rem; letter-spacing: 0.12em; text-transform: uppercase;
    color: #a78bfa; background: rgba(167,139,250,0.1);
    border: 1px solid rgba(167,139,250,0.2);
    padding: 0.3rem 1rem; border-radius: 999px; margin-bottom: 1.25rem;
  }
  h1 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(3.5rem, 10vw, 6rem);
    line-height: 1; letter-spacing: 0.02em;
    margin-bottom: 1rem; color: #fff;
  }
  .grad {
    background: linear-gradient(135deg, #a78bfa, #38bdf8);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .hero-sub { color: #64748b; max-width: 480px; margin: 0 auto; font-size: 1rem; }

  /* Stats bar */
  .stats-bar {
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 1px; background: rgba(255,255,255,0.06);
    border-radius: 12px; overflow: hidden; margin-bottom: 2.5rem;
  }
  .stat {
    background: #13131f; padding: 1.25rem; text-align: center;
  }
  .stat.accent { background: #16101f; }
  .stat-val { font-size: 1.75rem; font-weight: 700; color: #fff; line-height: 1; }
  .stat.accent .stat-val { color: #a78bfa; }
  .stat-label { font-size: 0.75rem; color: #475569; margin-top: 0.3rem; text-transform: uppercase; letter-spacing: 0.05em; }

  /* Start panel */
  .start-panel {
    background: #13131f;
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 16px; padding: 2rem; margin-bottom: 2.5rem;
  }
  .start-panel h2 { font-size: 1rem; color: #94a3b8; margin-bottom: 1.5rem; text-transform: uppercase; letter-spacing: 0.08em; }

  .filter-row { display: flex; flex-direction: column; gap: 1.25rem; margin-bottom: 1.75rem; }
  .filter-group label { display: block; font-size: 0.75rem; color: #475569; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 0.5rem; }

  .btn-group { display: flex; flex-wrap: wrap; gap: 0.4rem; }
  .btn-group button {
    background: #0c0c14; border: 1px solid rgba(255,255,255,0.08);
    color: #64748b; padding: 0.35rem 0.85rem; border-radius: 7px;
    font-family: 'Outfit', sans-serif; font-size: 0.82rem; cursor: pointer;
    transition: all 0.15s;
  }
  .btn-group button:hover { border-color: rgba(255,255,255,0.2); color: #e2e8f0; }
  .btn-group button.sel {
    background: rgba(167,139,250,0.12); border-color: rgba(167,139,250,0.4);
    color: #a78bfa;
  }

  .start-btn {
    width: 100%; padding: 0.9rem;
    background: linear-gradient(135deg, #7c3aed, #2563eb);
    border: none; border-radius: 10px; color: #fff;
    font-family: 'Outfit', sans-serif; font-size: 1rem; font-weight: 600;
    cursor: pointer; transition: opacity 0.2s;
  }
  .start-btn:hover { opacity: 0.88; }

  /* Category grid */
  .category-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 1rem; margin-bottom: 2rem;
  }
  .cat-card {
    background: #13131f; border: 1px solid rgba(255,255,255,0.06);
    border-radius: 12px; padding: 1.25rem;
    transition: border-color 0.2s;
  }
  .cat-card:hover { border-color: var(--cc); }
  .cat-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
  .cat-icon { font-size: 1.4rem; }
  .cat-pct { font-size: 0.8rem; color: var(--cc); font-weight: 600; }
  .cat-name { font-size: 0.85rem; font-weight: 500; margin-bottom: 0.75rem; }
  .progress-bar { height: 4px; background: rgba(255,255,255,0.06); border-radius: 2px; overflow: hidden; margin-bottom: 0.4rem; }
  .progress-fill { height: 100%; background: var(--cc); border-radius: 2px; transition: width 0.5s ease; }
  .cat-sub { font-size: 0.72rem; color: #475569; }

  .reset-btn {
    background: none; border: 1px solid rgba(239,68,68,0.3);
    color: #ef4444; padding: 0.5rem 1.25rem; border-radius: 8px;
    font-family: 'Outfit', sans-serif; font-size: 0.85rem; cursor: pointer;
    transition: all 0.2s;
  }
  .reset-btn:hover { background: rgba(239,68,68,0.08); }

  /* ── STUDY ──────────────────────────────────────────────────────── */
  main.study { display: flex; flex-direction: column; align-items: center; padding-top: 2rem; }

  .study-header { width: 100%; max-width: 680px; margin-bottom: 2rem; }
  .study-progress-text { font-size: 0.8rem; color: #475569; margin-bottom: 0.5rem; text-align: right; }
  .study-progress-bar { height: 3px; background: rgba(255,255,255,0.06); border-radius: 2px; }
  .study-progress-fill { height: 100%; background: linear-gradient(90deg, #7c3aed, #38bdf8); border-radius: 2px; transition: width 0.4s ease; }

  .card-wrap { width: 100%; max-width: 680px; }

  .card {
    background: #13131f;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 20px; padding: 2.5rem;
    min-height: 380px; display: flex; flex-direction: column;
    gap: 1.5rem;
  }

  .card-meta { display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap; }
  .card-cat { font-size: 0.82rem; font-weight: 500; }
  .card-diff { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.08em; font-weight: 600; }
  .streak { font-size: 0.75rem; color: #f59e0b; margin-left: auto; }

  .q-label, .a-label {
    font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.1em;
    margin-bottom: 0.6rem;
  }
  .q-label { color: #38bdf8; }
  .a-label { color: #a78bfa; }

  .card-question { flex: 1; }
  .card-question p { font-size: 1.2rem; line-height: 1.6; color: #f1f5f9; font-weight: 400; }

  .card-answer p { font-size: 0.97rem; line-height: 1.75; color: #cbd5e1; }

  .card-tags { display: flex; flex-wrap: wrap; gap: 0.4rem; }
  .tag {
    font-size: 0.72rem; padding: 0.2rem 0.6rem; border-radius: 5px;
    background: rgba(255,255,255,0.04); color: #475569;
    border: 1px solid rgba(255,255,255,0.06);
  }

  .reveal-btn {
    margin-top: auto;
    display: flex; align-items: center; justify-content: center; gap: 0.75rem;
    padding: 0.9rem; background: rgba(56,189,248,0.08);
    border: 1px solid rgba(56,189,248,0.2); color: #38bdf8;
    border-radius: 10px; font-family: 'Outfit', sans-serif; font-size: 1rem; font-weight: 500;
    cursor: pointer; transition: all 0.2s;
  }
  .reveal-btn:hover { background: rgba(56,189,248,0.14); }

  .kbd {
    display: inline-flex; align-items: center; justify-content: center;
    background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);
    border-radius: 4px; padding: 0.1rem 0.4rem; font-size: 0.7rem; color: #64748b;
  }

  .answer-btns { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-top: auto; }
  .ans-btn {
    display: flex; align-items: center; justify-content: center; gap: 0.5rem;
    padding: 0.85rem; border: none; border-radius: 10px;
    font-family: 'Outfit', sans-serif; font-size: 0.95rem; font-weight: 600;
    cursor: pointer; transition: all 0.15s;
  }
  .ans-btn.wrong { background: rgba(239,68,68,0.12); color: #ef4444; border: 1px solid rgba(239,68,68,0.2); }
  .ans-btn.right { background: rgba(34,197,94,0.12); color: #22c55e; border: 1px solid rgba(34,197,94,0.2); }
  .ans-btn.wrong:hover { background: rgba(239,68,68,0.22); }
  .ans-btn.right:hover { background: rgba(34,197,94,0.22); }

  .study-hint { margin-top: 1.5rem; font-size: 0.78rem; color: #334155; }
  kbd {
    background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);
    border-radius: 4px; padding: 0.1rem 0.4rem; font-size: 0.72rem; color: #64748b;
  }

  /* ── DONE ───────────────────────────────────────────────────────── */
  main.done { display: flex; align-items: center; justify-content: center; min-height: 70vh; }
  .done-card {
    background: #13131f; border: 1px solid rgba(255,255,255,0.08);
    border-radius: 20px; padding: 3rem; text-align: center; max-width: 440px; width: 100%;
  }
  .done-icon { font-size: 3rem; margin-bottom: 1rem; }
  .done-card h2 { font-size: 1.75rem; font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.05em; margin-bottom: 0.5rem; }
  .done-card p { color: #64748b; margin-bottom: 2rem; }
  .done-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: rgba(255,255,255,0.06); border-radius: 10px; overflow: hidden; margin-bottom: 2rem; }
  .done-stat { background: #0c0c14; padding: 1.25rem; }
  .done-val { font-size: 2rem; font-weight: 700; color: #a78bfa; }
  .done-label { font-size: 0.72rem; color: #475569; text-transform: uppercase; letter-spacing: 0.06em; margin-top: 0.25rem; }
  .done-btns { display: flex; flex-direction: column; gap: 0.75rem; }
  .outline-btn {
    padding: 0.8rem; background: none; border: 1px solid rgba(255,255,255,0.1);
    color: #64748b; border-radius: 10px; font-family: 'Outfit', sans-serif;
    font-size: 0.95rem; cursor: pointer; transition: all 0.15s;
  }
  .outline-btn:hover { border-color: rgba(255,255,255,0.2); color: #e2e8f0; }

  /* ── BROWSE ─────────────────────────────────────────────────────── */
  main.browse h2 { font-family: 'Bebas Neue', sans-serif; font-size: 2.5rem; letter-spacing: 0.05em; margin-bottom: 2rem; }
  .browse-section { margin-bottom: 2.5rem; }
  .browse-section-header {
    display: flex; justify-content: space-between; align-items: center;
    padding: 0.75rem 1rem; background: #13131f;
    border-left: 3px solid var(--cc); border-radius: 0 8px 8px 0;
    margin-bottom: 0.75rem; font-weight: 600; font-size: 0.95rem;
  }
  .browse-count { font-size: 0.75rem; color: #475569; }
  .browse-cards { display: flex; flex-direction: column; gap: 0.4rem; }
  .browse-card {
    background: #13131f; border: 1px solid rgba(255,255,255,0.06);
    border-radius: 8px; overflow: hidden;
  }
  .browse-card summary {
    display: flex; align-items: center; gap: 0.75rem;
    padding: 0.9rem 1rem; cursor: pointer; list-style: none;
    font-size: 0.88rem; gap: 0.75rem;
  }
  .browse-card summary::-webkit-details-marker { display: none; }
  .browse-card summary:hover { background: rgba(255,255,255,0.02); }
  .browse-q { flex: 1; }
  .browse-diff { font-size: 0.72rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; }
  .browse-reviewed { color: #22c55e; font-size: 0.8rem; }
  .browse-answer { padding: 1rem 1rem 1.25rem; border-top: 1px solid rgba(255,255,255,0.04); }
  .browse-answer p { font-size: 0.88rem; color: #94a3b8; line-height: 1.7; margin-bottom: 0.75rem; }
  .browse-tags { display: flex; flex-wrap: wrap; gap: 0.35rem; }

  @media (max-width: 600px) {
    main { padding: 2rem 1rem 4rem; }
    .stats-bar { grid-template-columns: repeat(2, 1fr); }
    .card { padding: 1.5rem; }
    nav { padding: 0.75rem 1rem; }
  }
</style>
