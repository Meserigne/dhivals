<script setup lang="ts">
defineProps<{
  title: string
  lead: string
}>()

const LOGO_SRC = '/assets/logo.png'
</script>

<template>
  <div class="relative overflow-hidden bg-slate-950 text-white">
    <div class="absolute inset-0" aria-hidden="true">
      <img
        src="/assets/hero1.jpg"
        alt=""
        class="h-full w-full object-cover opacity-40"
        width="1920"
        height="1280"
        loading="eager"
        decoding="async"
      >
      <div class="absolute inset-0 bg-slate-950/70" />
    </div>
    <DhivalsSiteNav>
      <template #logo>
        <img
          :src="LOGO_SRC"
          alt="Dhivals"
          width="120"
          height="30"
          class="h-7 w-auto sm:h-8"
          decoding="async"
        >
      </template>
    </DhivalsSiteNav>
    <div class="relative z-10 mx-auto max-w-6xl px-6 pb-16 pt-10 sm:px-10 sm:pb-20 sm:pt-14">
      <h1 class="max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
        {{ title }}
      </h1>
      <p class="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
        {{ lead }}
      </p>
    </div>
  </div>
</template>
