import {
  dictionaryFor as appDictionaryFor,
  isLocale,
  LOCALE_IDS,
  type LocaleId,
} from '../../../listenoop-web/src/i18n/translations';

export const en = {
  promotion: {
    lead: "Listenoop automatically splits audio into clips you can merge, split, and replay to practice listening and speaking at your own pace.",
    tryDemo: "Try the interactive demo",
    demo: "Demo",
    sections: "Sections",
    listen: "Tap a clip to listen.",
    pace: "Adjust the playback speed and repeat count.",
    get: "Get Listenoop",
    availability: "Mobile download links are currently unavailable.",
    privacy: "Privacy policy",
    support: "Support",
  },
  about: {
    screenshots: {
      replay: {
        title: "Tap a clip to replay it",
        detail: "Go back to the words you missed and listen as many times as you need.",
        alt: "Listenoop waveform with a clip highlighted during replay",
      },
      speed: {
        title: "Slow down for shadowing",
        detail: "Lower the playback speed so you have time to speak along.",
        alt: "Listenoop playback speed dial set to 0.75×",
      },
      playlists: {
        title: "Keep your practice audio together",
        detail: "Create named playlists for lessons, podcasts, or recordings you want to revisit.",
        alt: "Listenoop playlist with language practice recordings",
      },
    },
    open: 'Open Listenoop',
    opening: {
      context: "Are you learning a language too?",
      question: "Sound familiar?",
      solution: "What if you could replay just the bit you missed?",
      restart: "Replay introduction",
      answers: {
        rewind: "Tap once to hear it again.",
        markers: "Merge or split to choose what repeats.",
        shadow: "Loop the clip and speak along when you’re ready.",
      },
      problems: {
        rewind: "Keep rewinding for one phrase?",
        markers: "Still adjusting the A–B markers?",
        shadow: "Does the speaker move on before you can speak along?",
      },
      lead: "Swipe to adjust the part you want to replay.",
      rewind:
        'Do you rewind for one sound and end up halfway through the previous sentence?',
      markers: 'Do you fiddle with A–B markers just to hear one phrase again?',
      shadow: 'Do you find it hard to keep up when shadowing the speaker?',
      tryIt: "Try Listenoop",
      example: "Try it yourself.",
      introTitle: "can offer you such adjustable clips",
      closing: "Listenoop finds the pauses in your audio and turns it into clips you can replay and reshape.",
      splitHint: "Swipe up to split the waveform.",
      mergeHint: "Swipe down to merge the waveforms.",
    },
    replay: {
      repeat: "Repeat clip",
      label: "Hear the difference",
      merge: "Merge clips",
      split: "Split clip",
      playWhole: "Play the whole passage",
      playFirst: "Play the first clip",
      playShort: "Play just the last clip",
    },
    demo: {
      detailsTitle: "Make every listening session more effective.",
      back: 'Back to demo',
      title: "Make your own clip",
      mergeHint: "🔗 Swipe down on a clip to join it with a neighbor.",
      splitHint: "✂️ Swipe up on the merged clip to split it again.",
      gestures:
        'Tap a clip to hear it. 🔗 Swipe down to merge, ✂️ swipe up to split at a pause, and swipe left or right to browse the waveform.',
      solutions: {
        rewind: {
          title: 'Go straight to the sound you missed',
          detail:
            'Listenoop finds pauses and makes clips for you. Pick one from the waveform to hear that moment again.',
        },
        markers: {
          title: "Merge or split to shape your replay",
          detail:
            'Each clip has its own start and end. Merge clips to hear the full phrase, or split a clip to focus on the tricky part.',
        },
        shadow: {
          title: 'Speak along, one clip at a time',
          detail:
            'Let the same line come around again. Listen on one pass, speak with the recording on the next, and move on when you’re ready.',
        },
      },
      player: 'Sample player',
      sample: 'English sample',
      duration: '{seconds} sec',
      play: 'Play sample',
      pause: 'Pause sample',
      playbackSpeed: 'Playback speed',
      error: 'The sample couldn’t play.',
    },
    manual: {
      title: 'Start with something you want to hear',
      load: {
        title: 'Play your own audio locally',
        detail:
          'Your audio plays on your device. No AI, no uploads, and no remote processing.',
        tap: 'Tap',
        more: 'More',
        playlist: 'and choose Playlist. Then tap',
        music: 'Add tracks',
        instructions:
          'and choose an option.',
        files: 'Add audio files',
        folder: 'Add audio folder',
        and: 'and',
        playlistTip: 'You can save tracks in a named playlist.',
      },
      replay: {
        title: 'Replay a clip',
        press: 'Press',
        detail:
          'to hear the track in context. When something catches your ear, pause and tap its clip. Set Repeats per clip in Settings or in the quick controls when they’re visible.',
      },
      edit: {
        title: 'Make the clip fit what you hear',
        detail:
          '🔗 Swipe down to merge with a neighboring clip. ✂️ Swipe up to split at an available split point. Under Merge scope, choose Selected clip for a local edit or Whole track to regroup by pause length.',
      },
      pace: {
        title: 'Practice at your pace',
        detail:
          'Pause to change playback speed. Use the skip controls to jump by your chosen interval, or turn on Clips in tracklist in Settings to repeat each clip before moving on.',
      },
    },
    practice: {
      title: 'Give it a month. Hear the difference.',
      pronunciation: {
        title: 'Start with the sounds',
        detail:
          'Get familiar with the language’s basic sounds. Then see how closely you can imitate what you hear, even before you know what it means.',
      },
      audio: {
        title: 'Pick a recording you can mostly follow',
        detail:
          'Try New Concept English or a textbook recording. If you’re in school, start with your own course audio and go back a grade if you need something easier.',
      },
      daily: {
        title: 'Work with a minute or two of audio each day',
        detail:
          'Give yourself a month with a little practice each day. Listen closely, say the phrase out loud, then try speaking along. You can split at a natural pause to focus on the rhythm of one phrase.',
      },
      feedback: {
        title: 'It’s okay if a sound takes a while',
        detail:
          'Slow the clip down and listen for just one sound. If it still won’t click, move on and come back tomorrow with fresh ears.',
      },
      progress: {
        title: 'Come back to the clip that stumped you',
        detail:
          'Save a clip that’s hard to follow today. A month from now, play it at its original speed and see how much more you can catch on the first listen.',
      },
    },
  },
  actions: {
    about: 'About Listenoop',
  },
  waveform: {
    ariaLabel: 'Waveform — use arrow keys to seek',
    clipActive: 'Clip {number}, active — press Enter to toggle playback',
    clipPlay: 'Clip {number} — press Enter to play',
    longClip: 'Long clip',
    fromLongClip: 'From long clip',
    includesLongClip: 'Includes long clip audio',
    splittable: 'Splittable',
  },
  settings: {
    theme: 'Theme',
    language: 'Language',
  },
  themes: {
    listenoop: 'Listenoop Night',
    glass: 'Glass',
    dark: 'Solarized Dark',
    light: 'Spring',
    midnight: 'Gruvbox Dark',
    paper: 'Summer',
    autumn: 'Autumn',
    winter: 'Winter',
    nova: 'Tokyo Night',
    rose: 'Lilac',
    qinghua: 'Qinghua',
    yingluo: 'Yingluo',
    norge: 'Norway',
  },
  app: {
    listeningLoopIcon: 'Listening loop',
  },
} as const;

export const no: Messages = {
  promotion: {
    lead: "Listenoop deler lyd automatisk i klipp som du kan slå sammen, dele og spille av på nytt for å øve på å lytte og snakke i ditt eget tempo.",
    tryDemo: "Prøv den interaktive demoen",
    demo: "Demo",
    sections: "Deler",
    listen: "Trykk på et klipp for å lytte.",
    pace: "Juster avspillingshastigheten og antallet repetisjoner.",
    get: "Skaff deg Listenoop",
    availability: "Nedlastingslenker for mobil er foreløpig ikke tilgjengelige.",
    privacy: "Personvern",
    support: "Brukerstøtte",
  },
  about: {
    screenshots: {
      replay: {
        title: "Trykk på et klipp for å høre det igjen",
        detail: "Gå tilbake til ordene du gikk glipp av, og lytt så mange ganger du trenger.",
        alt: "Lydbølge i Listenoop med et markert klipp som spilles av på nytt",
      },
      speed: {
        title: "Senk farten når du øver på å snakke samtidig",
        detail: "Spill av lyden saktere, så du rekker å snakke sammen med den du lytter til.",
        alt: "Hastighetskontrollen i Listenoop er satt til 0,75×",
      },
      playlists: {
        title: "Samle lyden du øver med",
        detail: "Lag navngitte spillelister for leksjoner, podkaster eller opptak du vil høre igjen.",
        alt: "Spillelisten Listening practice med tre lydspor",
      },
    },
    open: 'Åpne Listenoop',
    opening: {
      context: "Lærer du også et språk?",
      question: "Kjenner du deg igjen?",
      solution: "Hva om du kunne høre bare det du gikk glipp av?",
      restart: "Spill av introduksjonen på nytt",
      answers: {
        rewind: "Trykk én gang for å høre igjen.",
        markers: "Del eller slå sammen klipp for å velge hva som gjentas.",
        shadow: "Gjenta klippet og snakk i takt når du er klar.",
      },
      problems: {"rewind":"Spoler du stadig tilbake for å høre én frase?","markers":"Justerer du fortsatt A–B-markørene?","shadow":"Går taleren videre før du rekker å snakke i takt?"},
      lead: "Sveip for å justere delen du gikk glipp av, og lytt igjen.",
      rewind:
        'Spoler du tilbake for å høre én lyd, men havner midt i forrige setning?',
      markers:
        'Må du stadig justere A–B-markørene bare for å høre én frase om igjen?',
      shadow:
        'Er det vanskelig å holde tritt når du prøver å snakke i takt med taleren?',
      tryIt: "Prøv Listenoop",
      example: "Slik?",
      introTitle: "gir deg klipp du kan tilpasse",
      closing: "Listenoop finner pausene i lydopptaket og lager klipp du kan spille om igjen, dele og slå sammen.",
      splitHint: "Sveip opp for å dele lydbølgen.",
      mergeHint: "Sveip ned for å slå sammen lydbølgene.",
    },
    replay: {
      repeat: "Gjenta klippet",
      label: "Hør forskjellen",
      merge: "Slå sammen klipp",
      split: "Del klippet",
      playWhole: "Spill av hele passasjen",
      playFirst: "Spill av første klipp",
      playShort: "Spill av bare siste klipp",
    },
    demo: {
      detailsTitle: "Dette kan du gjøre med klipp",
      back: 'Tilbake til demoen',
      title: "Lag et klipp du vil høre igjen",
      mergeHint: "🔗 Sveip ned på det første klippet for å slå det sammen med det neste.",
      splitHint: "✂️ Sveip opp på klippet du slo sammen, for å dele det igjen. Trykk på delen du vil øve på.",
      gestures:
        'Trykk på et klipp for å høre det. 🔗 Sveip ned for å slå sammen, ✂️ sveip opp for å dele ved en pause, og sveip til venstre eller høyre for å bla i bølgeformen.',
      solutions: {
        rewind: {
          title: 'Gå rett til lyden du gikk glipp av',
          detail:
            'Listenoop finner pausene og deler opptaket i klipp. Trykk på et klipp i bølgeformen for å høre akkurat den delen igjen.',
        },
        markers: {
          title: "Slå sammen eller del klipp for å velge hva du vil høre igjen",
          detail:
            'Hvert klipp har et start- og sluttpunkt. Slå sammen klipp for å høre hele frasen, eller del et klipp for å øve på den vanskelige biten.',
        },
        shadow: {
          title: 'Snakk i takt, ett klipp om gangen',
          detail:
            'Lytt første gang, snakk i takt med taleren neste gang, og gå videre når du er klar.',
        },
      },
      player: 'Eksempelspiller',
      sample: 'Engelsk lydprøve',
      duration: '{seconds} sek',
      play: 'Spill av lydprøven',
      pause: 'Sett lydprøven på pause',
      playbackSpeed: 'Avspillingshastighet',
      error: 'Lydprøven kunne ikke spilles av.',
    },
    manual: {
      title: 'Start med noe du har lyst til å høre',
      load: {
        title: 'Spill av din egen lyd på enheten',
        detail:
          'Lyden spilles av på enheten din. Ingen KI, ingen opplasting og ingen behandling på en server.',
        tap: 'Trykk på',
        more: 'Mer',
        playlist: 'og velg Avspillingsliste. Trykk deretter på',
        music: 'Legg til spor',
        instructions: 'og velg et alternativ.',
        files: 'Legg til lydfiler',
        folder: 'Legg til lydmappe',
        and: 'og',
        playlistTip: 'Du kan lagre spor i en navngitt spilleliste.',
      },
      replay: {
        title: 'Hør et klipp om igjen',
        press: 'Trykk på',
        detail:
          'for å høre klippet i sammenheng. Når noe fanger oppmerksomheten din, kan du sette på pause og trykke på klippet. Velg antall repetisjoner i Innstillinger eller i hurtigkontrollene når de vises.',
      },
      edit: {
        title: 'Tilpass klippet til det du vil høre',
        detail:
          '🔗 Sveip ned for å slå sammen med et naboklipp. ✂️ Sveip opp for å dele ved et tilgjengelig delingspunkt. Velg Valgt klipp for å endre bare der du sveiper, eller Hele sporet for å gruppere klippene etter pauselengde.',
      },
      pace: {
        title: 'Øv i ditt eget tempo',
        detail:
          'Sett avspillingen på pause for å endre hastigheten. Bruk hoppknappene for å hoppe med intervallet du har valgt, eller velg Klipp i spillelisten i Innstillinger for å gjenta hvert klipp før spilleren går videre.',
      },
    },
    practice: {
      title: 'Øv i én måned. Hør forskjellen.',
      pronunciation: {
        title: 'Start med lydene',
        detail:
          'Bli kjent med de grunnleggende lydene i språket. Prøv å etterligne det du hører, også når du ennå ikke vet hva ordene betyr.',
      },
      audio: {
        title: 'Velg et opptak du stort sett kan følge',
        detail:
          'Prøv New Concept English eller lyd fra en lærebok. Går du på skolen, kan du begynne med lyd fra din egen lærebok og prøve et lavere klassetrinn hvis du trenger noe enklere.',
      },
      daily: {
        title: 'Øv med ett til to minutter lyd hver dag',
        detail:
          'Gi deg selv en måned med litt øving hver dag. Lytt nøye, si frasen høyt, og prøv så å snakke i takt. Del ved en naturlig pause for å øve på rytmen i én frase.',
      },
      feedback: {
        title: 'Det er greit om en lyd tar tid',
        detail:
          'Senk hastigheten og lytt etter én lyd om gangen. Hvis den fortsatt er vanskelig å få tak i, kan du gå videre og prøve igjen i morgen.',
      },
      progress: {
        title: 'Gå tilbake til klippet du slet med',
        detail:
          'Ta vare på et klipp som er vanskelig å følge i dag. Spill det av i vanlig hastighet om en måned, og legg merke til hvor mye du får med deg på første lytt.',
      },
    },
  },
  actions: {
    about: 'Om Listenoop',
  },
  waveform: {
    ariaLabel: 'B\u00f8lgjeform – bruk piltastene for \u00e5 spole',
    clipActive:
      'Klipp {number}, aktivt — trykk Enter for å starte eller stoppe avspillingen',
    clipPlay: 'Klipp {number} — trykk Enter for å spille av',
    longClip: 'Langt klipp',
    fromLongClip: 'Fra et langt klipp',
    includesLongClip: 'Inneholder lyd fra et langt klipp',
    splittable: 'Kan splittes',
  },
  settings: {
    theme: 'Tema',
    language: 'Spr\u00e5k',
  },
  themes: {
    listenoop: 'Listenoop Night',
    glass: 'Glass',
    dark: 'Solarized Dark',
    light: 'Vår',
    midnight: 'Gruvbox Dark',
    paper: 'Sommer',
    autumn: 'Høst',
    winter: 'Vinter',
    nova: 'Tokyo Night',
    rose: 'Lysrosa',
    qinghua: 'Qinghua',
    yingluo: 'Yingluo',
    norge: 'Norge',
  },
  app: {
    listeningLoopIcon: 'Lytte\u00f8kke',
  },
};

export const zh: Messages = {
  promotion: {
    lead: "Listenoop 自动将音频分成可合并、拆分和重播的片段，让你按自己的节奏练习听力和口语。",
    tryDemo: "试用互动演示",
    demo: "演示",
    sections: "章节",
    listen: "点击任意片段试听。",
    pace: "调整播放速度和重复次数。",
    get: "获取 Listenoop",
    availability: "目前暂无移动应用下载链接。",
    privacy: "隐私政策",
    support: "支持",
  },
  about: {
    screenshots: {
      replay: {
        title: "点一下片段，马上重听",
        detail: "回到刚才没听清的地方，想听几遍就听几遍。",
        alt: "Listenoop 波形中高亮显示正在重听的片段",
      },
      speed: {
        title: "放慢语速，轻松跟读",
        detail: "调低播放速度，给自己留出时间跟着原声一起说。",
        alt: "Listenoop 的播放速度调节控件设为 0.75 倍速",
      },
      playlists: {
        title: "把练习音频放在一起",
        detail: "为课程、播客或想复听的录音创建有名称的播放列表。",
        alt: "包含三个音频的 Listening practice 播放列表",
      },
    },
    open: '打开 Listenoop',
    opening: {
      context: "你也在学一门语言吗？",
      question: "这些情况熟悉吗？",
      solution: "如果只重听刚才没听清的那一小段呢？",
      restart: "重播介绍",
      answers: {
        rewind: "轻点一下就能重听。",
        markers: "合并或拆分片段，自己决定循环哪一段。",
        shadow: "先循环听，准备好了再跟读。",
      },
      problems: {"rewind":"为了听清一句话，总得倒回去？","markers":"还在反复调整 A–B 标记？","shadow":"还没来得及跟读，说话的人就已经讲到下一句了？"},
      lead: "滑动调整刚才没听清的那一段，再听一遍。",
      rewind: '想重听一个音，进度条却一下拉回了上一句的中间？',
      markers: '只是想再听一遍，就得来回调整 A–B 循环的起止点？',
      shadow: '练习影子跟读时，你是不是很难跟上说话人的语速？',
      tryIt: "试试 Listenoop",
      example: "像这样吗？",
      introTitle: "为你提供这样的可调整片段",
      closing: "Listenoop 会找到录音里的停顿，自动切成可以重听、拆分和合并的片段。",
      splitHint: "向上滑动可拆分波形。",
      mergeHint: "向下滑动可合并波形。",
    },
    replay: {
      repeat: "循环播放片段",
      label: "听听有什么不同",
      merge: "合并片段",
      split: "分割片段",
      playWhole: "播放整段",
      playFirst: "播放第一段",
      playShort: "只播放最后一个片段",
    },
    demo: {
      detailsTitle: "片段可以这样用",
      back: '回到演示',
      title: "制作你想重播的片段",
      mergeHint: "🔗 在第一个片段上向下滑动，将它与下一个片段合并。",
      splitHint: "✂️ 在合并后的片段上向上滑动，将它重新分开。点按你想练习的那一段。",
      gestures: '点一下片段，听听看。🔗 向下滑动可合并，✂️ 向上滑动可在停顿处拆分，左右滑动可浏览波形。',
      solutions: {
        rewind: {
          title: '直接跳回刚才没听清的地方',
          detail: 'Listenoop 会找出录音中的停顿，把音频分成片段。点一下波形里的片段，就能马上重听那一小段。',
        },
        markers: {
          title: "合并或分割，选出你想重播的片段",
          detail: '每个片段都有自己的起点和终点。想听完整一句，就合并片段。想专练难听清的部分，就把它拆短。',
        },
        shadow: {
          title: '一次跟读一小段',
          detail: '第一遍先听，下一遍跟着说话人一起说。等你准备好了，再接着听下一段。',
        },
      },
      player: '示例播放器',
      sample: '英语示例',
      duration: '{seconds} 秒',
      play: '播放示例',
      pause: '暂停示例',
      playbackSpeed: '播放速度',
      error: '无法播放示例音频。',
    },
    manual: {
      title: '从一段你想听的录音开始',
      load: {
        title: '在自己的设备上播放音频',
        detail: '你的音频只在自己的设备上播放。无需 AI，不上传，也不交给服务器处理。',
        tap: '点击',
        more: '更多选项',
        playlist: '并选择“播放列表”，再点击',
        music: '添加音轨',
        instructions: '并选择一种导入方式。',
        files: '添加音频',
        folder: '添加音频文件夹',
        and: '和',
        playlistTip: '你可以将音轨保存到自己命名的播放列表。',
      },
      replay: {
        title: '重听一个片段',
        press: '按',
        detail:
          '先听一听前后文。遇到想仔细听的地方，暂停，再点一下对应的片段。你可以在设置里调整片段重复次数，也可以在快捷控件显示时直接调整。',
      },
      edit: {
        title: '把片段调成你想听的长度',
        detail:
          '🔗 向下滑动可与相邻片段合并。✂️ 向上滑动可在可用的拆分点拆分。想只调整当前片段，就选择“选中的片段”。想按停顿时长重新划分整段录音，就选择“整个音轨”。',
      },
      pace: {
        title: '按自己的节奏来',
        detail:
          '暂停后可以调整播放速度。用跳转按钮按设定的间隔前进或后退。如果想让播放器重复每个片段再继续，可以在设置里选择“片段播放列表”。',
      },
    },
    practice: {
      title: '练习一个月，听出变化。',
      pronunciation: {
        title: '先从声音入手',
        detail: '先熟悉这门语言的基本发音。即使还不知道词义，也可以试着听清并模仿那些声音。',
      },
      audio: {
        title: '挑一段大致能跟上的录音',
        detail: '学英语可以试试《新概念英语》，也可以用课本配套音频。如果你还在上学，可以先用自己的课本，觉得太难时再试试低一年级的音频。',
      },
      daily: {
        title: '每天精听一两分钟的原始音频',
        detail: '给自己一个月，每天练一点。先仔细听，再大声复述，然后试着跟原声一起说。你可以在自然停顿处拆开片段，专心练一句话的节奏。',
      },
      feedback: {
        title: '一时听不清也没关系',
        detail: '把速度放慢，一次只听一个音。如果还是没听清，先继续往下练，明天再回来试试。',
      },
      progress: {
        title: '回头听听当初卡住的那一段',
        detail: '留一段今天觉得难跟上的录音。一个月后用原速再听一遍，看看第一遍就能听出多少。',
      },
    },
  },
  actions: {
    about: '关于 Listenoop',
  },
  waveform: {
    ariaLabel: '波形图 — 使用方向键定位',
    clipActive: '片段 {number}，已选中。按 Enter 键播放或停止',
    clipPlay: '片段 {number}。按 Enter 键播放',
    longClip: '长片段',
    fromLongClip: '来自长片段',
    includesLongClip: '包含长片段的音频',
    splittable: '可拆分',
  },
  settings: {
    theme: '主题',
    language: '语言',
  },
  themes: {
    listenoop: 'Listenoop Night',
    glass: 'Glass',
    dark: 'Solarized Dark',
    light: '春日',
    midnight: 'Gruvbox Dark',
    paper: '盛夏',
    autumn: '金秋',
    winter: '冬雪',
    nova: 'Tokyo Night',
    rose: '丁香',
    qinghua: '青花瓷',
    yingluo: '璎珞',
    norge: '挪威',
  },
  app: {
    listeningLoopIcon: '循环聆听',
  },
};

/** Recursively turns `as const` leaf literals into plain `string`s. */
export type DeepStringify<T> = {
  [K in keyof T]: T[K] extends string ? string : DeepStringify<T[K]>;
};

/** Message shape any locale must satisfy (English keys, string leaves). */
export type Messages = DeepStringify<typeof en>;

/** Recursively builds a dot-path key union, e.g. "settings.tabPlayback". */
export type TranslationKey = {
  [K in keyof Messages]: Messages[K] extends string
    ? K extends string
      ? K
      : never
    : K extends string
      ? `${K}.${DeepKeys<Messages[K]>}`
      : never;
}[keyof Messages];

type DeepKeys<T> = T extends string
  ? never
  : {
      [K in keyof T]-?: K extends string
        ? T[K] extends string
          ? K
          : `${K}.${DeepKeys<T[K]>}`
        : never;
    }[keyof T];

export type TranslationParams = Record<string, string | number>;

const dictionaries: Record<string, Messages> = {en, zh, no};

export {isLocale, LOCALE_IDS, type LocaleId};

function mergeMessages<T extends object>(base: T, translated: object): T {
  return Object.fromEntries(Object.entries(base).map(([key, fallback]) => {
    const value = (translated as Record<string, unknown>)[key];
    if (typeof fallback === 'string') return [key, typeof value === 'string' ? value : fallback];
    return [key, value && typeof value === 'object' ? mergeMessages(fallback, value) : fallback];
  })) as T;
}

const promotionTranslations = {
  es: {
    lead: "Listenoop divide el audio automáticamente en fragmentos que puedes unir, dividir y repetir para practicar la escucha y el habla a tu ritmo.",
    tryDemo: "Prueba la demo interactiva",
    demo: "Demo",
    sections: "Secciones",
    listen: "Toca un fragmento para escucharlo.",
    pace: "Ajusta la velocidad de reproducción y el número de repeticiones.",
    get: "Consigue Listenoop",
    availability: "Los enlaces de descarga para móviles aún no están disponibles.",
    privacy: "Política de privacidad",
    support: "Ayuda",
  },
  fr: {
    lead: "Listenoop découpe automatiquement l’audio en extraits que tu peux fusionner, scinder et réécouter pour travailler ta compréhension et ton expression orale à ton rythme.",
    tryDemo: "Essaie la démo interactive",
    demo: "Démo",
    sections: "Sections",
    listen: "Touche un extrait pour l’écouter.",
    pace: "Ajuste la vitesse de lecture et le nombre de répétitions.",
    get: "Télécharger Listenoop",
    availability: "Les liens de téléchargement sur mobile sont actuellement indisponibles.",
    privacy: "Politique de confidentialité",
    support: "Assistance",
  },
  de: {
    lead: "Listenoop unterteilt Audio automatisch in Clips, die du zusammenfügen, teilen und wiederholen kannst, um Hören und Sprechen in deinem Tempo zu üben.",
    tryDemo: "Interaktive Demo ausprobieren",
    demo: "Demo",
    sections: "Abschnitte",
    listen: "Tippe auf einen Clip, um ihn anzuhören.",
    pace: "Passe das Wiedergabetempo und die Anzahl der Wiederholungen an.",
    get: "Listenoop herunterladen",
    availability: "Downloadlinks für Mobilgeräte sind derzeit nicht verfügbar.",
    privacy: "Datenschutzerklärung",
    support: "Support",
  },
  it: {
    lead: "Listenoop divide automaticamente l’audio in clip che puoi unire, dividere e riascoltare per esercitarti ad ascoltare e parlare al tuo ritmo.",
    tryDemo: "Prova la demo interattiva",
    demo: "Demo",
    sections: "Sezioni",
    listen: "Tocca una clip per ascoltarla.",
    pace: "Regola la velocità di riproduzione e il numero di ripetizioni.",
    get: "Scarica Listenoop",
    availability: "I link per il download su dispositivi mobili non sono ancora disponibili.",
    privacy: "Informativa sulla privacy",
    support: "Assistenza",
  },
  pt: {
    lead: "O Listenoop divide o áudio automaticamente em trechos que você pode unir, dividir e repetir para praticar a escuta e a fala no seu ritmo.",
    tryDemo: "Experimente a demonstração interativa",
    demo: "Demonstração",
    sections: "Seções",
    listen: "Toque em um trecho para ouvir.",
    pace: "Ajuste a velocidade de reprodução e o número de repetições.",
    get: "Baixar o Listenoop",
    availability: "Os links para baixar o aplicativo ainda não estão disponíveis.",
    privacy: "Política de privacidade",
    support: "Suporte",
  },
  ja: {
    lead: "Listenoopは音声を自動でクリップに分けます。結合・分割・繰り返し再生で、自分のペースで聞く練習と話す練習ができます。",
    tryDemo: "インタラクティブデモを試す",
    demo: "デモ",
    sections: "セクション",
    listen: "クリップをタップして聞いてみましょう。",
    pace: "再生速度と繰り返し回数を調整できます。",
    get: "Listenoopを入手",
    availability: "モバイル版のダウンロードリンクは現在ありません。",
    privacy: "プライバシーポリシー",
    support: "サポート",
  },
  ko: {
    lead: "Listenoop은 오디오를 자동으로 클립으로 나눕니다. 클립을 합치거나 나누고 반복 재생하면서 자신의 속도로 듣기와 말하기를 연습할 수 있습니다.",
    tryDemo: "인터랙티브 데모 체험하기",
    demo: "데모",
    sections: "섹션",
    listen: "클립을 탭해서 들어 보세요.",
    pace: "재생 속도와 반복 횟수를 조절해 보세요.",
    get: "Listenoop 다운로드",
    availability: "현재 모바일 다운로드 링크를 이용할 수 없습니다.",
    privacy: "개인정보 처리방침",
    support: "지원",
  },
  nl: {
    lead: "Listenoop verdeelt audio automatisch in clips die je kunt samenvoegen, splitsen en herhalen om in je eigen tempo te oefenen met luisteren en spreken.",
    tryDemo: "Probeer de interactieve demo",
    demo: "Demo",
    sections: "Onderdelen",
    listen: "Tik op een clip om te luisteren.",
    pace: "Pas de afspeelsnelheid en het aantal herhalingen aan.",
    get: "Listenoop downloaden",
    availability: "Downloadlinks voor mobiele apparaten zijn momenteel niet beschikbaar.",
    privacy: "Privacybeleid",
    support: "Ondersteuning",
  },
  sv: {
    lead: "Listenoop delar automatiskt upp ljudet i klipp som du kan slå ihop, dela och spela upp igen för att öva på att lyssna och tala i din egen takt.",
    tryDemo: "Prova den interaktiva demon",
    demo: "Demo",
    sections: "Avsnitt",
    listen: "Tryck på ett klipp för att lyssna.",
    pace: "Ändra uppspelningshastighet och antal repetitioner.",
    get: "Hämta Listenoop",
    availability: "Nedladdningslänkar för mobila enheter är för närvarande inte tillgängliga.",
    privacy: "Integritetspolicy",
    support: "Support",
  },
  da: {
    lead: "Listenoop opdeler automatisk lyden i klip, som du kan slå sammen, dele og afspille igen for at øve lytning og tale i dit eget tempo.",
    tryDemo: "Prøv den interaktive demo",
    demo: "Demo",
    sections: "Afsnit",
    listen: "Tryk på et klip for at lytte.",
    pace: "Juster afspilningshastigheden og antallet af gentagelser.",
    get: "Hent Listenoop",
    availability: "Downloadlinks til mobilen er ikke tilgængelige i øjeblikket.",
    privacy: "Privatlivspolitik",
    support: "Support",
  },
  fi: {
    lead: "Listenoop jakaa äänen automaattisesti leikkeiksi, joita voit yhdistää, jakaa ja toistaa harjoitellaksesi kuuntelua ja puhumista omaan tahtiisi.",
    tryDemo: "Kokeile interaktiivista demoa",
    demo: "Demo",
    sections: "Osiot",
    listen: "Kuuntele napauttamalla leikettä.",
    pace: "Säädä toistonopeutta ja toistojen määrää.",
    get: "Lataa Listenoop",
    availability: "Mobiilisovelluksen latauslinkkejä ei ole tällä hetkellä saatavilla.",
    privacy: "Tietosuojakäytäntö",
    support: "Tuki",
  },
  ca: {
    lead: "Listenoop divideix l’àudio automàticament en fragments que pots unir, dividir i repetir per practicar l’escolta i la parla al teu ritme.",
    tryDemo: "Prova la demostració interactiva",
    demo: "Demostració",
    sections: "Seccions",
    listen: "Toca un fragment per escoltar-lo.",
    pace: "Ajusta la velocitat de reproducció i el nombre de repeticions.",
    get: "Descarrega Listenoop",
    availability: "Els enllaços de baixada per a mòbils encara no estan disponibles.",
    privacy: "Política de privadesa",
    support: "Assistència",
  },
  is: {
    lead: "Listenoop skiptir hljóði sjálfkrafa í búta sem þú getur sameinað, skipt og endurspilað til að æfa hlustun og tal á þínum hraða.",
    tryDemo: "Prófaðu gagnvirku sýnishornið",
    demo: "Sýnishorn",
    sections: "Kaflar",
    listen: "Ýttu á bút til að hlusta.",
    pace: "Breyttu spilunarhraða og fjölda endurtekninga.",
    get: "Sækja Listenoop",
    availability: "Niðurhalstenglar fyrir farsíma eru ekki tiltækir sem stendur.",
    privacy: "Persónuverndarstefna",
    support: "Aðstoð",
  },
  lb: {
    lead: "Listenoop deelt Audio automatesch a Clips op. Du kanns se zesummeleeën, deelen an nach eng Kéier ofspillen, fir an dengem eegenen Tempo ze lauschteren a schwätzen ze üben.",
    tryDemo: "Probéier den interaktiven Demo",
    demo: "Demo",
    sections: "Rubricken",
    listen: "Tip op e Clip fir en ze lauschteren.",
    pace: "Pass d’Ofspillvitess an d’Zuel vun de Widderhuelungen un.",
    get: "Listenoop eroflueden",
    availability: "Downloadlinke fir mobil Apparater sinn de Moment net disponibel.",
    privacy: "Dateschutz",
    support: "Hëllef",
  },
  mt: {
    lead: "Listenoop jaqsam l-awdjo awtomatikament fi klipps li tista’ tgħaqqad, taqsam u terġa’ ddoqq biex tipprattika s-smigħ u t-taħdit bil-pass tiegħek.",
    tryDemo: "Ipprova d-demo interattiva",
    demo: "Demo",
    sections: "Taqsimiet",
    listen: "Agħfas fuq klipp biex tisimgħu.",
    pace: "Aġġusta l-veloċità tad-daqq u n-numru ta’ repetizzjonijiet.",
    get: "Niżżel Listenoop",
    availability: "Il-links għat-tniżżil fuq il-mowbajl bħalissa mhumiex disponibbli.",
    privacy: "Politika tal-privatezza",
    support: "Appoġġ",
  },
  el: {
    lead: "Το Listenoop χωρίζει αυτόματα τον ήχο σε αποσπάσματα που μπορείς να ενώσεις, να χωρίσεις και να ξανακούσεις για να εξασκηθείς στην ακρόαση και την ομιλία με τον ρυθμό σου.",
    tryDemo: "Δοκίμασε τη διαδραστική επίδειξη",
    demo: "Επίδειξη",
    sections: "Ενότητες",
    listen: "Πάτησε ένα απόσπασμα για να το ακούσεις.",
    pace: "Ρύθμισε την ταχύτητα αναπαραγωγής και τον αριθμό των επαναλήψεων.",
    get: "Λήψη του Listenoop",
    availability: "Οι σύνδεσμοι λήψης για κινητά δεν είναι προς το παρόν διαθέσιμοι.",
    privacy: "Πολιτική απορρήτου",
    support: "Υποστήριξη",
  },
  he: {
    lead: "Listenoop מחלק את השמע אוטומטית לקטעים שאפשר לחבר, לפצל ולהשמיע שוב כדי לתרגל האזנה ודיבור בקצב שלך.",
    tryDemo: "נסו את ההדגמה האינטראקטיבית",
    demo: "הדגמה",
    sections: "מדורים",
    listen: "לחצו על קטע כדי להאזין לו.",
    pace: "התאימו את מהירות ההשמעה ואת מספר החזרות.",
    get: "הורדת Listenoop",
    availability: "קישורי ההורדה לנייד אינם זמינים כרגע.",
    privacy: "מדיניות פרטיות",
    support: "תמיכה",
  },
  ar: {
    lead: "يقسّم Listenoop الصوت تلقائيًا إلى مقاطع يمكنك دمجها وتقسيمها وإعادة تشغيلها لتتدرّب على الاستماع والتحدث بالسرعة التي تناسبك.",
    tryDemo: "جرّب العرض التفاعلي",
    demo: "عرض تجريبي",
    sections: "الأقسام",
    listen: "اضغط على مقطع للاستماع إليه.",
    pace: "اضبط سرعة التشغيل وعدد مرات التكرار.",
    get: "تنزيل Listenoop",
    availability: "روابط التنزيل للأجهزة المحمولة غير متاحة حاليًا.",
    privacy: "سياسة الخصوصية",
    support: "الدعم",
  },
  hi: {
    lead: "Listenoop ऑडियो को अपने-आप क्लिप में बाँटता है। अपनी गति से सुनने और बोलने का अभ्यास करने के लिए क्लिप जोड़ें, बाँटें या फिर से चलाएँ।",
    tryDemo: "इंटरैक्टिव डेमो आज़माएँ",
    demo: "डेमो",
    sections: "अनुभाग",
    listen: "सुनने के लिए किसी क्लिप पर टैप करें।",
    pace: "प्लेबैक की गति और दोहराव की संख्या बदलें।",
    get: "Listenoop डाउनलोड करें",
    availability: "मोबाइल डाउनलोड लिंक अभी उपलब्ध नहीं हैं।",
    privacy: "गोपनीयता नीति",
    support: "सहायता",
  },
} satisfies Record<Exclude<LocaleId, 'en' | 'no' | 'zh'>, Messages['promotion']>;

export function dictionaryFor(locale: string): Messages {
  const app = appDictionaryFor(locale);
  const page = dictionaries[locale] ?? mergeMessages(en, app);
  return {
    ...page,
    promotion: Object.hasOwn(promotionTranslations, locale)
      ? promotionTranslations[locale as keyof typeof promotionTranslations]
      : page.promotion,
    settings: {
      ...page.settings,
      language: app.settings.language,
      theme: app.settings.theme,
    },
    about: {
      ...page.about,
      practice: app.about.practice,
      demo: {...page.about.demo, back: app.about.demo.back},
    },
    themes: app.themes,
  };
}

/**
 * Resolves a dot-path key against a message object and interpolates
 * `{name}` params. Falls back to the key itself when missing.
 */
export function translate(
  messages: Messages,
  key: TranslationKey,
  params?: TranslationParams,
): string {
  let value: unknown = messages;
  for (const part of key.split('.')) {
    if (typeof value !== 'object' || value === null) break;
    value = (value as Record<string, unknown>)[part];
  }
  if (typeof value !== 'string') {
    if (import.meta.env.DEV)
      console.warn(`[i18n] missing translation for "${key}"`);
    return key;
  }
  if (!params) return value;
  return value.replace(/\{(\w+)\}/g, (match, name) =>
    Object.prototype.hasOwnProperty.call(params, name)
      ? String(params[name])
      : match,
  );
}
