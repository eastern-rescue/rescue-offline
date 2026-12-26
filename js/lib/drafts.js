// 編輯頁沒存完的草稿，手機上最多保留兩份：最近改的，和還沒決定要不要還原的那一份。
// 純邏輯，畫面與存取在 js/views/editor.js，測試在 tests/drafts.test.mjs。

export const DRAFT_KEYS = ['editorDraft', 'editorDraftOld']; // 新的在前

// mine：這次正在改的（還沒改是 null）；kept：之前留下的，新的在前。回傳要寫進手機的 [[key, 草稿或 undefined]]，undefined 是清掉
export const draftSlots = (mine, kept) => {
  const list = [mine, ...kept].filter(Boolean);
  return DRAFT_KEYS.map((k, i) => [k, list[i]]);
};

// 失去權限時這份草稿要不要清掉。ids：這次清掉的案件；root：只清哪一份雲端資料，沒給就都清。自己新增、沒上過雲端的不動
export function draftRevoked(draft, { ids, root }) {
  const sync = draft?.base?._sync;
  const from = sync?.source === 'cloud' && (sync.root || 'cases');
  return ids.includes(draft?.key) || (!!from && (!root || from === root));
}
