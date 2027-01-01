<script setup>
// Original hand-drawn style scene: a sunny desk where an idea turns into an app.
// Purely decorative, so it is hidden from screen readers.
</script>

<template>
  <svg class="hello-art" viewBox="0 0 400 240" aria-hidden="true" focusable="false">
    <!-- sun -->
    <circle cx="334" cy="52" r="28" fill="#fbbf24" />
    <g stroke="#fbbf24" stroke-width="5" stroke-linecap="round">
      <path d="M334 10v6M334 88v6M292 52h6M370 52h6M304 22l5 5M359 77l5 5M364 22l-5 5M309 77l-5 5" />
    </g>
    <!-- soft hill behind the desk -->
    <path d="M10 204C40 100 150 70 236 112C300 142 358 130 390 204Z" fill="#ffe0c2" />
    <!-- speech bubble with a heart -->
    <path d="M44 34h92a18 18 0 0 1 18 18v30a18 18 0 0 1-18 18H88l-24 20 4-20H44a18 18 0 0 1-18-18V52a18 18 0 0 1 18-18Z" fill="#fff" stroke="#f3c9a5" stroke-width="3" />
    <path d="M90 86c-22-13-27-23-23-31 5-9 18-8 23 2 5-10 18-11 23-2 4 8-1 18-23 31Z" fill="#e11d63" />
    <!-- laptop -->
    <rect x="140" y="112" width="148" height="92" rx="10" fill="#33211a" />
    <rect x="148" y="120" width="132" height="76" rx="5" fill="#fff9f2" />
    <rect x="158" y="130" width="52" height="8" rx="4" fill="#c2410c" />
    <rect x="158" y="146" width="84" height="6" rx="3" fill="#f1dcc6" />
    <rect x="158" y="158" width="68" height="6" rx="3" fill="#f1dcc6" />
    <rect x="158" y="172" width="42" height="15" rx="7.5" fill="#0f766e" />
    <!-- smiley on the screen -->
    <circle cx="252" cy="172" r="16" fill="#fbbf24" />
    <circle cx="246" cy="168" r="2.4" fill="#33211a" />
    <circle cx="258" cy="168" r="2.4" fill="#33211a" />
    <path d="M244 176q8 8 16 0" fill="none" stroke="#33211a" stroke-width="2.4" stroke-linecap="round" />
    <path d="M116 204h196l-8 12a10 10 0 0 1-8 4H132a10 10 0 0 1-8-4Z" fill="#7b6254" />
    <!-- coffee mug -->
    <path d="M62 166h44v28a16 16 0 0 1-16 16H78a16 16 0 0 1-16-16Z" fill="#be185d" />
    <path d="M106 174h6a10 10 0 0 1 0 20h-6" fill="none" stroke="#be185d" stroke-width="6" />
    <path d="M76 156c-8-10 8-12 0-22M94 156c-8-10 8-12 0-22" fill="none" stroke="#e0bf9f" stroke-width="4" stroke-linecap="round" />
    <!-- plant -->
    <path d="M336 188c-2-34-18-46-36-46 0 26 14 42 36 46Z" fill="#0f766e" />
    <path d="M336 188c0-42 16-60 38-62 2 34-12 56-38 62Z" fill="#14a38f" />
    <path d="M318 186h38l-6 34h-26Z" fill="#ea7a3c" />
    <!-- table line -->
    <path d="M20 221h360" stroke="#e0bf9f" stroke-width="5" stroke-linecap="round" />
  </svg>
</template>

<style scoped>
.hello-art {
  display: block;
  width: 100%;
  max-width: 400px;
  height: auto;
  margin: 0 auto;
}
</style>
