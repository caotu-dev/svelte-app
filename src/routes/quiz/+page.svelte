<script lang="ts">
  import { getRandomItems, shuffleArray } from "$lib/utils/common";
  import { vocabStore, type Vocab } from "$lib/utils/vocab-store";
  import { slide, fade } from "svelte/transition";

  type TgameState = "idle" | "select" | "finished";
  interface TWordSet {
    id: string;
    word: string;
    meaning: string;
    answers: string[];
  }
  const wordList = [...$vocabStore];
  const wordBundleOptions = [5,10,15,20,40,100];

  // Game state
  let gameState: TgameState = $state("idle");
  let gameStart = $state(false);

  const maxThinkingTime = 5; // 5 seconds
  const maxTimePerItem = 8; // 8s

  let counter = $state(0);
  let maxWordsLength = $state(0);
  let currentIndex = $state(0);
  let words = $state<Vocab[]>();
  let currentWords = $state<TWordSet[]>([] as any);

  let score = $state(0);
  let bestScore = $state(0);

  let shouldRevealAnswer = $derived(counter > maxThinkingTime && counter < maxTimePerItem);
  let timer = $derived(Math.max(maxThinkingTime - counter, 0));

  function start(max: number) {
    score = 0;

    maxWordsLength = max <= wordList.length ? max : wordList.length;
    words = getRandomItems(wordList, maxWordsLength);

    currentWords = words.map((w) => {
      const otherMn = getRandomItems(wordList, 2).map((_) => _.meaning);
      const answers = shuffleArray([w.meaning, ...otherMn]);
      return {
        id: w.id,
        word: w.word,
        meaning: w.meaning,
        answers: answers,
      };
    });

    gameStart = true;
  }

  function moveToNextWord() {
    counter = 0;
    currentIndex += 1;
  }

  function finishGame() {
    gameStart = false;
    currentIndex = 0;
    gameState = "finished";
    bestScore = score > bestScore ? score : bestScore;
  }

  function checkAnswer(answer: string) {
    if(counter > maxThinkingTime) return;

    if (currentWords[currentIndex].meaning === answer) {
      score += 1;
    }

    counter = maxThinkingTime;
  }

  // Game loop
  $effect(() => {
    if (gameStart) {
      const interval = setInterval(() => {

        counter += 1;

        if (counter >= maxTimePerItem) {
            moveToNextWord();
        }

        if (currentIndex === maxWordsLength) {
          clearInterval(interval);
          finishGame();
        }
      }, 1000);

      return () => {
        clearInterval(interval);
      };
    }
  });
</script>

<div
  class="relative bg-primary p-4 border-2 border-indigo-600 rounded-xs h-[calc(100dvh-128px)] flex items-center justify-center"
>
  {@render HeaderStat()}
  {#if gameStart}
    <div transition:slide>
        {#if !shouldRevealAnswer}
            <p in:slide out:fade class="text-9xl text-center">{timer}</p>
            {@render WordCard(currentWords[currentIndex])}
        {:else}
            {@render CorrectAnswerCard(currentWords[currentIndex])}
        {/if}
    </div>
  {:else}
    <div
      class="bottom-0 flex flex-col gap-3 items-center justify-center"
    >
      {#if gameState === "idle"}
        <div transition:slide class="flex flex-col gap-3">
          <h1 class="text-4xl">Vocab memory</h1>
          <button
            class="btn btn-success w-full text-xl"
            onclick={() => (gameState = "select")}>Start</button
          >
        </div>
      {:else if gameState === "select"}
        <div transition:slide class="flex flex-col gap-3">
          <h1 class="text-2xl">Select words bundle</h1>
          {#each wordBundleOptions as max }
          <button class="btn btn-info w-full text-xl" onclick={() => start(max)}
            >{max} words</button
          >
          {/each}
        </div>
      {:else if gameState === "finished"}
        <div transition:slide class="flex flex-col gap-3">
          <h1 class="text-4xl">Your score: <b>{score}</b></h1>
          <button
            class="btn btn-success w-full text-xl"
            onclick={() => (gameState = "select")}>Play again</button
          >
        </div>
      {/if}
    </div>
  {/if}
</div>

{#snippet HeaderStat()}
    <div
    class="text-xl absolute left-0 top-2 px-2 flex gap-3 justify-between w-full"
    >
    <p>Score: <b>{score}</b></p>
    <p>
        {#if gameStart}
            Question: {currentIndex+1}/{maxWordsLength}
        {/if}
    </p>
    <p>Best score: <b>{bestScore}</b></p>
    </div>
{/snippet}

{#snippet WordCard(item: TWordSet)}
<div
transition:slide
    class="card bg-info-content w-[calc(100dvw-60px)] mt-8 p-4 border rounded-md shadow-md">
    <div
        class="flex flex-col gap-4 items-center justify-center"
        >
        <p class="text-6xl">{item.word}</p>
        <p>Find the correct answer</p>
        {#each item.answers as a}
            <button onclick={() => checkAnswer(a)} class={`btn w-full btn-info text-xl`}>{a}</button>
        {/each}
    </div>
</div>
{/snippet}

{#snippet CorrectAnswerCard(item: TWordSet)}
<div
transition:slide={{delay: 300}}
    class="card bg-info-content w-[calc(100dvw-60px)] mt-8 p-4 border rounded-md shadow-md">
    <div
        class="flex flex-col gap-4 items-center justify-center"
        >
        <p class="text-6xl">{item.word}</p>
        <button class={`btn w-full btn-success text-4xl`}>{item.meaning}</button>
    </div>
</div>
{/snippet}