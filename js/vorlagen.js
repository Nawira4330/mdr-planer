// Vorlagen für den Verpaarungsratgeber (Partner-Rassen, Schwerpunkt,
// Sortierung, Farbwünsche, Schlagwörter, Besitzer) - je Konto in der Tabelle
// "zuchtplaner_presets" (migration_054 in der MDR-Datenbank). Angelegt und
// bearbeitet werden sie hier oder in den Einstellungen der Pferdedatenbank
// (js/zuchtplanerVorlagen.js dort schreibt dasselbe "settings"-Format - bei
// Änderungen beide anpassen). Ohne Login oder ohne die Tabelle bleibt der
// ganze Vorlagen-Kasten ausgeblendet.
//
// settings = {
//   breeds: null (= Rasse des gewählten Pferds)
//           | { auto: true, rasselos, mix } (= dazu Rasselose mit Vorgaben)
//           | { include: [], exclude: [], rasselos: '', mix: [] },
//   schwerpunkt, sortMode, comboSecond, comboWeight,
//   farben: { include: [], any: [], exclude: [] }, tags: { include: [], exclude: [] },
//   owner: ''
// }
//
// Nutzt die Zustände/Filter aus js/zuchtplaner.js.

const VORLAGE_STANDARD = {
  breeds: null, schwerpunkt: 'gp', sortMode: 'best', comboSecond: 'extpct', comboWeight: 50,
  farben: { include: [], any: [], exclude: [] }, tags: { include: [], exclude: [] }, owner: '',
};

let vorlagen = [];
let activeVorlage = null;
// Besitzer-Vorgabe, bis renderBestMatches die Auswahlliste befüllt hat.
let pendingVorlageOwner = null;

async function loadVorlagen() {
  if (!isLoggedIn()) return;
  const { data, error } = await supabaseClient
    .from('zuchtplaner_presets')
    .select('id, name, settings, is_default')
    .eq('user_id', currentAuthSession.user.id)
    .order('name');
  if (error || !data) return;
  vorlagen = data;
  document.querySelector('#vorlagen-fieldset').hidden = false;
  fillVorlageSelect();
}

function fillVorlageSelect() {
  const select = document.querySelector('#vorlage-select');
  select.innerHTML = '<option value="">Keine Vorlage (Standard)</option>';
  for (const v of vorlagen) {
    const opt = document.createElement('option');
    opt.value = v.id;
    opt.textContent = v.is_default ? `${v.name} (Standard-Vorlage)` : v.name;
    select.appendChild(opt);
  }
  select.value = activeVorlage?.id || '';
}

function wireVorlagen() {
  document.querySelector('#vorlage-select').addEventListener('change', (e) => {
    applyVorlage(vorlagen.find((v) => v.id === e.target.value) || null);
    renderBestMatches();
  });
  document.querySelector('#vorlage-save-btn').addEventListener('click', saveVorlage);
}

function applyDefaultVorlage() {
  const standard = vorlagen.find((v) => v.is_default);
  if (!standard) return;
  applyVorlage(standard);
  document.querySelector('#vorlage-select').value = standard.id;
}

// Überträgt eine Vorlage (null = Standardwerte) auf alle Bedienelemente.
// Rendert nicht selbst; die Partner-Rassen setzt renderBestMatches beim
// nächsten Lauf (lastPartnerSeedKey zurückgesetzt).
function applyVorlage(vorlage) {
  activeVorlage = vorlage;
  const s = { ...VORLAGE_STANDARD, ...(vorlage?.settings || {}) };
  schwerpunkt = s.schwerpunkt;
  sortMode = s.sortMode;
  comboSecond = s.comboSecond;
  comboWeight = s.comboWeight;
  document.querySelector('#schwerpunkt-select').value = schwerpunkt;
  document.querySelector('#sortierung-select').value = sortMode;
  document.querySelector('#combo-second-select').value = comboSecond;
  document.querySelector('#combo-weight-input').value = comboWeight;
  updateComboControlsVisibility();

  document.querySelectorAll('#farbwunsch-drop .checkdrop-tristate').forEach((item) => {
    const value = item.dataset.value;
    item.dataset.state = s.farben?.include?.includes(value) ? 'include'
      : s.farben?.exclude?.includes(value) ? 'exclude'
        : s.farben?.any?.includes(value) ? 'any' : 'neutral';
  });
  updateFarbwunschLabel();
  auswahlStallionTagFilter.setSelection(s.tags?.include, s.tags?.exclude);
  pendingVorlageOwner = s.owner || '';
  lastPartnerSeedKey = null;
}

function currentVorlageSettings() {
  return {
    breeds: {
      include: auswahlStallionBreedFilter.getSelected(),
      exclude: auswahlStallionBreedFilter.getExcluded(),
      rasselos: auswahlStallionBreedFilter.getThreshold(),
      mix: auswahlStallionBreedFilter.getAllowedMix(),
    },
    schwerpunkt, sortMode, comboSecond, comboWeight,
    farben: { include: selectedFarbwuensche(), any: selectedFarbalternativen(), exclude: selectedFarbausschluesse() },
    tags: { include: auswahlStallionTagFilter.getSelected(), exclude: auswahlStallionTagFilter.getExcluded() },
    owner: document.querySelector('#hengst-besitzer-select').value,
  };
}

// Gleicher Name = vorhandene Vorlage wird überschrieben.
async function saveVorlage() {
  const nameInput = document.querySelector('#vorlage-name');
  const statusEl = document.querySelector('#vorlage-status');
  const name = nameInput.value.trim();
  if (!name) {
    statusEl.textContent = 'Bitte zuerst einen Namen eingeben.';
    return;
  }
  // Ohne gewähltes Ausgangspferd ist die Rassen-Liste noch leer bzw. nicht
  // gesetzt - dann "Rasse des gewählten Pferds" (null) speichern.
  const settings = currentVorlageSettings();
  if (lastPartnerSeedKey === null) settings.breeds = activeVorlage?.settings?.breeds ?? null;
  statusEl.textContent = 'Speichert…';
  const { data, error } = await supabaseClient
    .from('zuchtplaner_presets')
    .upsert({ user_id: currentAuthSession.user.id, name, settings }, { onConflict: 'user_id,name' })
    .select('id, name, settings, is_default')
    .single();
  if (error) {
    statusEl.textContent = 'Speichern fehlgeschlagen: ' + error.message;
    return;
  }
  vorlagen = [...vorlagen.filter((v) => v.id !== data.id), data].sort((a, b) => a.name.localeCompare(b.name, 'de'));
  activeVorlage = data;
  fillVorlageSelect();
  nameInput.value = '';
  statusEl.textContent = `✓ Vorlage „${data.name}“ gespeichert`;
}
