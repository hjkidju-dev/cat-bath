(() => {
  const CATS = [
    { id: 1, chapter: '1', name: '大橘', room: '薄荷窗台', gag: '扭屁股挑衅', quote: '大橘一得意，就朝你摇头晃爪。它说自己是老虎，尾巴先笑弯了。', tip: '屁股一扭后腿就忘了跑，尾尖勾住时果断出手！' },
    { id: 2, chapter: '1', name: '奥利奥', room: '奶牛农舍', gag: '捂脸偷看', quote: '奥利奥捂住眼睛，偷偷数到三。捉迷藏玩了八次，八次都是它偷看。', tip: '捂脸偷看时耳朵先露出来，等两爪分开点正脸！' },
    { id: 3, chapter: '1', name: '煤球', room: '月牙阁楼', gag: '翻肚皮卖萌', quote: '煤球最爱把肚皮翻给人看。摸一下可以，沾水免谈。', tip: '翻身亮出肚皮最得意，瞄准肚子中央一击沾湿！' },
    { id: 4, chapter: '1', name: '花花', room: '樱花温泉', gag: '晴天撑小伞', quote: '花花出门，晴天也要带伞。碎步走得漂亮，伞却总慢半步。', tip: '伞挡住了脸挡不住后腿，点伞下或换高压水枪破伞！' },
    { id: 5, chapter: '1', name: '煤气罐', room: '海岸船屋', gag: '头顶小黄鸭', quote: '小黄鸭是煤气罐的帽子。它坚持说自己只是毛多。', tip: '等小黄鸭落回头顶的瞬间，点鸭子下面的脸！' },
    { id: 6, chapter: '2', name: '挖煤工', room: '咖啡烘焙坊', gag: '天花板倒挂', quote: '挖煤工总嫌地板太挤。它挂在上面，觉得是你站反了。', tip: '倒挂摆到头时前爪还在招手，点下巴上方的胸口！' },
    { id: 7, chapter: '2', name: '仙女喵', room: '紫藤花房', gag: '走秀伞步', quote: '仙女喵连躲水都像走秀。今天的第一排，坐满了橡皮鸭。', tip: '走伞步时腰会露出来，绕到伞下点腰或直接破伞！' },
    { id: 8, chapter: '2', name: '奶芙', room: '沙漠绿洲', gag: '鼓腮吹泡泡', quote: '奶芙吹泡泡，先鼓起两边脸。头上那朵小雏菊，是它自己挑的。', tip: '泡泡离嘴的瞬间点脸，别被飘走的泡泡带偏！' },
    { id: 9, chapter: '2', name: '底盘低', room: '蘑菇森林', gag: '短腿翻肚蹬腿', quote: '底盘低跑得快，刹车全靠肚皮。它从没输过钻床底比赛。', tip: '翻肚后瞄准两只后脚之间，也可撞落场景物件引诱！' },
    { id: 10, chapter: '2', name: '大橘王', room: '金橙狮泉', gag: '捋泡沫胡子', quote: '大橘王最近迷上了留胡子。两爪一捋，泡沫就翘成八字。', tip: '胡子一翘，立刻点胡子正下方的胸口！' },
    { id: 11, chapter: '3', name: '斑马线', room: '雷雨天台', gag: '转圈晕眼镜', quote: '斑马线一圈接一圈地转。它说地板刚刚偷偷转了一下。', tip: '转得越快停得越突然，眼镜歪向一边时瞄准镜片之间！' },
    { id: 12, chapter: '3', name: '外星喵', room: '土星舷窗', gag: '漏缝偷瞄', quote: '外星喵藏起脸，两只大耳朵留在外面。它一直相信自己能躲进茶杯里。', tip: '两爪分开时点胸口，别被高高竖起的耳朵骗了！' },
    { id: 13, chapter: '3', name: '蒲公英', room: '极光冰宫', gag: '毛球送飞吻', quote: '蒲公英的飞吻带着一阵毛毛雨。吹风机一开，浴室里就下雪。', tip: '爱心飞起来时点鼻尖，也可以用雪球撞冰晶引出破绽！' },
    { id: 14, chapter: '3', name: '拿铁', room: '马卡龙甜品店', gag: '墨镜慢摇', quote: '拿铁戴上墨镜，步子都慢了。每天午后，它都要在窗台晒出焦糖色。', tip: '墨镜压低时瞄准腰部，别追着晃动的脑袋跑！' },
    { id: 15, chapter: '3', name: 'DJ喵', room: '霓虹舞厅', gag: '墨镜卡拍摇肩', quote: '鼓点一响，DJ喵就开始摇肩。它的第一套鼓是三只空脸盆。', tip: 'DJ喵总要多晃半拍，看肩膀在墨镜压低时点胸口！' },
    { id: 16, chapter: '4', name: '糯米糍', room: '草莓大福', gag: '顶鸭打拍子', quote: '糯米糍一紧张就缩成一团。甜品架上有个空位，大小刚好。', tip: '小鸭落稳时点后腰，也能冲落草莓砸向大福引它分神！' },
    { id: 17, chapter: '4', name: '影分身', room: '落日道场', gag: '忍者鬼脸残影', quote: '影分身一溜烟，留下好几个鬼脸。它练了三年隐身，忘了藏红头巾。', tip: '伸长舌头做鬼脸时点本体鼻尖，别去追残影！' },
    { id: 18, chapter: '4', name: '发财', room: '金灯福堂', gag: '招财手摆爪', quote: '发财一招手，小水珠就往回飞。今天收到的第一笔财，是一颗纽扣。', tip: '勾爪时松手点胸口空隙，还能触发三段福堂道具接力！' },
    { id: 19, chapter: '4', name: '史莱姆喵', room: '水母洞窟', gag: '果冻波浪扭身', quote: '史莱姆喵晃一下，浑身都在荡。它和水母隔着玻璃学跳舞。', tip: '泡泡脱口时点身体中段，也能用珍珠撞水母引出破绽！' },
    { id: 20, chapter: '4', name: '干爽大帝', room: '红幕王座', gag: '撑伞倒挂轮换', quote: '干爽大帝每天都要巡视浴场。王冠擦得锃亮，洗澡的事明日再议。', tip: '换招时护不住下盘，带好破伞水具并盯紧倒挂尾尖停顿！' }
  ];

  const SHOTS = [
    {
      src: 'assets/shot-dodge.jpg',
      alt: '游戏实机截图：第一关薄荷窗台大橘凌空躲水',
      caption: '丝滑液态躲水 · 第 1 关薄荷窗台，大橘反重力闪避'
    },
    {
      src: 'assets/shot-ceiling.jpg',
      alt: '游戏实机截图：第六关咖啡烘焙坊挖煤工倒挂天花板',
      caption: '花式嘲讽名场面 · 第 6 关咖啡烘焙坊，挖煤工倒挂挑衅'
    },
    {
      src: 'assets/shot-care.jpg',
      alt: '游戏实机截图：奥利奥的八步完整泡澡护理',
      caption: '八步完整泡澡护理 · 搓泡、冲净、吹蓬收获「香香爪」'
    },
    {
      src: 'assets/shot-house.jpg',
      alt: '游戏实机截图：20 只洗香香的猫咪齐聚猫咪小屋',
      caption: '猫咪小屋全员入住 · 20 只猫咪与专属家具温馨共居'
    }
  ];

  // Build 20-cat roster buttons
  const rosterEl = document.getElementById('cat-roster');
  const portraitEl = document.getElementById('cat-portrait');
  const nameEl = document.getElementById('cat-name');
  const roomEl = document.getElementById('cat-room');
  const gagEl = document.getElementById('cat-gag');
  const quoteEl = document.getElementById('cat-quote');
  const tipEl = document.getElementById('cat-tip');
  const chapterTabs = Array.from(document.querySelectorAll('.chapter-tab'));

  let activeCatId = 1;
  let switchTimer = null;

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function renderRoster() {
    if (!rosterEl) return;
    const frag = document.createDocumentFragment();
    CATS.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-chip';
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', String(cat.id === activeCatId));
      btn.dataset.catId = String(cat.id);
      btn.dataset.chapter = cat.chapter;
      btn.innerHTML = `<img src="assets/cat-${pad2(cat.id)}.webp" alt="" width="58" height="58" decoding="async"><span>${cat.name}</span>`;
      btn.addEventListener('click', () => selectCat(cat.id));
      frag.appendChild(btn);
    });
    rosterEl.appendChild(frag);
  }

  function selectCat(id) {
    const cat = CATS.find((c) => c.id === id);
    if (!cat || !portraitEl) return;
    activeCatId = id;

    rosterEl?.querySelectorAll('.cat-chip').forEach((chip) => {
      chip.setAttribute('aria-selected', String(Number(chip.dataset.catId) === id));
    });

    clearTimeout(switchTimer);
    portraitEl.classList.add('is-switching');
    switchTimer = setTimeout(() => {
      portraitEl.src = `assets/cat-${pad2(cat.id)}.webp`;
      portraitEl.alt = `${cat.name} 头像`;
      nameEl.textContent = cat.name;
      roomEl.textContent = `第 ${cat.id} 关 · ${cat.room}`;
      gagEl.textContent = `招牌动作：${cat.gag}`;
      quoteEl.textContent = cat.quote;
      tipEl.textContent = `破局线索：${cat.tip}`;
      portraitEl.classList.remove('is-switching');
    }, 120);
  }

  chapterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const chapter = tab.dataset.chapter || 'all';
      chapterTabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));

      let firstVisibleId = null;
      let currentStillVisible = false;

      rosterEl?.querySelectorAll('.cat-chip').forEach((chip) => {
        const show = chapter === 'all' || chip.dataset.chapter === chapter;
        chip.hidden = !show;
        const cid = Number(chip.dataset.catId);
        if (show && firstVisibleId === null) firstVisibleId = cid;
        if (show && cid === activeCatId) currentStillVisible = true;
      });

      if (!currentStillVisible && firstVisibleId !== null) {
        selectCat(firstVisibleId);
      }
    });
  });

  renderRoster();

  // Screenshot Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const shotTriggers = Array.from(document.querySelectorAll('.shot-trigger'));
  let currentShot = 0;

  function renderShot(index) {
    currentShot = (index + SHOTS.length) % SHOTS.length;
    const item = SHOTS[currentShot];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
  }

  shotTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.shotIndex || 0);
      renderShot(idx);
      if (lightbox && typeof lightbox.showModal === 'function') {
        lightbox.showModal();
      }
    });
  });

  if (lightbox) {
    lightboxClose?.addEventListener('click', () => lightbox.close());
    lightboxPrev?.addEventListener('click', () => renderShot(currentShot - 1));
    lightboxNext?.addEventListener('click', () => renderShot(currentShot + 1));

    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });

    lightbox.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        renderShot(currentShot - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        renderShot(currentShot + 1);
      }
    });
  }

  // Copy TapTap Share Link
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  async function copyShareUrl(url) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
      } else {
        const input = document.createElement('textarea');
        input.value = url;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      showToast('已复制 TapTap 分享链接：' + url);
    } catch {
      showToast('复制失败，请直接点击“TapTap 游戏主页”访问');
    }
  }

  document.querySelectorAll('[data-share-url]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const url = btn.getAttribute('data-share-url');
      if (url) copyShareUrl(url);
    });
  });
})();
