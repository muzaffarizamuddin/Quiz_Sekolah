(function () {
  const characters = [
    { id: 'bear', name: 'Beruang Bintang' },
    { id: 'harimau', name: 'Harimau' },
    { id: 'kancil', name: 'Sang Kancil' }
  ];
  const guestKey = 'quiz-guest-avatar';
  const valid = value => characters.some(character => character.id === value);
  const label = value => characters.find(character => character.id === value).name;
  const source = (character, rank) => 'Tier_avatar/web/' + character + '-' + rank + '.webp';
  let selected = 'bear', currentRank = 'wood', request, busy = false, generation = 0;

  function guestChoice() {
    try {
      const saved = localStorage.getItem(guestKey);
      return valid(saved) ? saved : 'bear';
    } catch { return 'bear'; }
  }

  function paint() {
    const image = document.getElementById('avatarImage');
    image.src = source(selected, currentRank);
    image.alt = label(selected) + ' · ' + currentRank;
    document.getElementById('avatarName').textContent = label(selected);
    const options = document.getElementById('avatarOptions');
    if (options.childElementCount) {
      for (const button of options.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', String(button.dataset.character === selected));
        button.disabled = busy;
      }
    }
    document.getElementById('avatarChange').disabled = busy;
  }

  function message(text) {
    document.getElementById('avatarMessage').textContent = text;
  }

  async function choose(value) {
    if (busy || !valid(value)) return;
    busy = true;
    paint();
    message('Menyimpan…');
    try {
      if (request) {
        const saved = await request('save', value);
        if (!valid(saved?.avatar)) throw Error('save failed');
        selected = saved.avatar;
      } else {
        localStorage.setItem(guestKey, value);
        selected = value;
      }
      paint();
      document.getElementById('avatarDialog').close();
      document.getElementById('avatarStatus').textContent = '✓ Avatar disimpan';
    } catch {
      message('Avatar belum disimpan. Cuba lagi.');
    } finally {
      busy = false;
      paint();
    }
  }

  function showPicker() {
    if (busy) return;
    const options = document.getElementById('avatarOptions');
    options.replaceChildren();
    for (const character of characters) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.character = character.id;
      const image = document.createElement('img');
      image.src = source(character.id, currentRank);
      image.alt = '';
      const name = document.createElement('span');
      name.textContent = character.name;
      button.append(image, name);
      button.addEventListener('click', () => choose(character.id));
      options.append(button);
    }
    message('');
    paint();
    document.getElementById('avatarDialog').showModal();
  }

  async function mount(rank, cloudRequest) {
    const version = ++generation;
    currentRank = rank;
    request = cloudRequest;
    selected = request ? 'bear' : guestChoice();
    busy = Boolean(request);
    const panel = document.getElementById('avatarPanel');
    panel.hidden = false;
    document.getElementById('avatarChange').onclick = showPicker;
    document.getElementById('avatarClose').onclick = () => document.getElementById('avatarDialog').close();
    document.getElementById('avatarOptions').replaceChildren();
    document.getElementById('avatarStatus').textContent = busy ? 'Memuatkan avatar…' : '';
    paint();
    if (request) {
      try {
        const data = await request('load');
        if (version !== generation) return;
        if (!valid(data?.avatar)) throw Error('load failed');
        selected = data.avatar;
        document.getElementById('avatarStatus').textContent = '';
      } catch {
        if (version !== generation) return;
        document.getElementById('avatarStatus').textContent = 'Avatar gagal dimuatkan. Cuba tukar semula.';
      } finally {
        if (version === generation) {
          busy = false;
          paint();
        }
      }
    }
  }

  window.avatarPicker = { mount };
})();
