import { writeFileSync } from "node:fs";
const css = `
@page { size: A4; margin: 13mm 15mm; }
*{box-sizing:border-box} body{font:10pt/1.45 "Segoe UI",Arial,sans-serif;color:#17171c;margin:0}
h1{font-size:24pt;margin:0;letter-spacing:-.02em} .role{color:#55555e;margin:2px 0 8px;font-size:12pt}
.contact{font-size:9.5pt;color:#33333a} .contact span+span::before{content:" · ";color:#999}
h2{font-size:9.5pt;text-transform:uppercase;letter-spacing:.12em;color:#55555e;border-bottom:1px solid #d6d6dc;padding-bottom:3px;margin:16px 0 7px}
.item{margin:0 0 10px;break-inside:avoid} .item h3{margin:0;font-size:11pt;display:flex;justify-content:space-between;gap:12px}
.item h3 small{font-weight:400;color:#6b6b73;font-size:9.5pt} .item p{margin:2px 0 0} .stack{color:#6b6b73;font-size:9.5pt}
.sk{display:grid;grid-template-columns:120px 1fr;gap:3px 12px} .sk b{font-weight:600}`;
const page = (lang, d) => `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><title>${d.title}</title><style>${css}</style></head><body>
<h1>Jhonatan</h1><div class="role">${d.role}</div>
<div class="contact"><span>danilhcuckjhonatan@gmail.com</span><span>github.com/jhonadanil</span><span>youtube.com/@jhonalab</span></div>
<h2>${d.h_sum}</h2><p>${d.sum}</p>
<h2>${d.h_proj}</h2>${d.projects.map(([n,s,t,st])=>`<div class="item"><h3>${n}<small>${s}</small></h3><p>${t}</p><p class="stack">${st}</p></div>`).join("")}
<h2>${d.h_skills}</h2><div class="sk">${d.skills.map(([k,v])=>`<b>${k}</b><span>${v}</span>`).join("")}</div>
<h2>${d.h_lang}</h2><p>${d.lang}</p></body></html>`;
const es = { title:"Jhonatan · CV", role:"Desarrollador de software", h_sum:"Perfil", h_proj:"Proyectos", h_skills:"Tecnologías", h_lang:"Idiomas",
 sum:"Desarrollador de software que diseña, programa y publica sus propios productos: aplicaciones web, programas de escritorio y plugins de audio. Experiencia en Rust y TypeScript, motores de audio en tiempo real y aprendizaje automático.",
 projects:[
 ["Riff Studio","Beta publicada · jhonadanil.github.io/riff-studio","DAW de escritorio para rock con amplis, pedales y batería gratis. Motor de audio nativo de baja latencia (ASIO y WASAPI), alojamiento de plugins VST3 e instrumentos por pista, piano roll, exportación a WAV de 24 bits, instalador para Windows con actualizaciones automáticas y releases con GitHub Actions.","Rust · Tauri · React · TypeScript · Zustand"],
 ["Riff Plugins","En desarrollo · github.com/jhonadanil","Plugins VST3 y CLAP (amplis, pedales y afinador) con DSP propio: válvulas, filtros y oversampling, y una cadena completa en un solo plugin (Riff Rig).","Rust · DSP · VST3 · CLAP"],
 ["Mewdoro","Publicada · mewdoro.web.app","App web con notas estilo Notion, editor de código, tareas, rutinas con rachas, calendario y Pomodoro. Cuentas con correo o Google, datos en la nube con reglas de seguridad por usuario y modo sin conexión.","React · TypeScript · Firebase · Tailwind"],
 ["Cozzy Room","En desarrollo","Videojuego en Unity hecho en equipo con una artista 3D.","Unity · C#"],
 ["Proyectos de IA","github.com/jhonadanil","Plantilla de ciencia de datos (regresión, clasificación, clustering y anomalías), ML Lab (antes Web Predict Lab; API en FastAPI e interfaz en React), cuadernos de deep learning (CNN, RNN, GAN, transformadores).","Python · scikit-learn · TensorFlow · PyTorch · FastAPI"]],
 skills:[["Lenguajes","Rust, TypeScript, Python, C#"],["Web y escritorio","React, Vite, Tailwind CSS, Tauri"],["Audio","DSP, VST3, CLAP, ASIO, WASAPI"],["IA y datos","scikit-learn, TensorFlow, Keras, PyTorch, FastAPI"],["Nube y herramientas","Firebase, GitHub Actions, Git, Unity"]],
 lang:"Español (nativo)" };
const en = { title:"Jhonatan · Resume", role:"Software developer", h_sum:"Profile", h_proj:"Projects", h_skills:"Skills", h_lang:"Languages",
 sum:"Software developer who designs, builds and ships his own products: web apps, desktop programs and audio plugins. Experience with Rust and TypeScript, real-time audio engines and machine learning.",
 projects:[
 ["Riff Studio","Beta released · jhonadanil.github.io/riff-studio","Desktop DAW for rock with free amps, pedals and drums. Low-latency native audio engine (ASIO and WASAPI), per-track VST3 plugin and instrument hosting, piano roll, 24-bit WAV export, Windows installer with automatic updates and releases through GitHub Actions.","Rust · Tauri · React · TypeScript · Zustand"],
 ["Riff Plugins","In development · github.com/jhonadanil","VST3 and CLAP plugins (amps, pedals and tuner) with custom DSP: tubes, filters and oversampling, and a full chain in a single plugin (Riff Rig).","Rust · DSP · VST3 · CLAP"],
 ["Mewdoro","Released · mewdoro.web.app","Web app with Notion-style notes, a code editor, tasks, routines with streaks, a calendar and a Pomodoro timer. Email or Google accounts, cloud data with per-user security rules, and offline mode.","React · TypeScript · Firebase · Tailwind"],
 ["Cozzy Room","In development","A Unity video game made as a team with a 3D artist.","Unity · C#"],
 ["AI projects","github.com/jhonadanil","Data science template (regression, classification, clustering, anomaly detection), ML Lab (formerly Web Predict Lab; FastAPI API and React interface), deep learning notebooks (CNN, RNN, GAN, transformers).","Python · scikit-learn · TensorFlow · PyTorch · FastAPI"]],
 skills:[["Languages","Rust, TypeScript, Python, C#"],["Web and desktop","React, Vite, Tailwind CSS, Tauri"],["Audio","DSP, VST3, CLAP, ASIO, WASAPI"],["AI and data","scikit-learn, TensorFlow, Keras, PyTorch, FastAPI"],["Cloud and tools","Firebase, GitHub Actions, Git, Unity"]],
 lang:"Spanish (native)" };
writeFileSync("cv/cv-es.html", page("es", es)); writeFileSync("cv/cv-en.html", page("en", en));
