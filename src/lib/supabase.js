import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

const DEVICE_KEY = 'closet-device-id';

/** 이 브라우저의 기기 id. 처음 한 번 랜덤으로 만들어 localStorage 에 저장한다. */
function getDeviceId() {
  try {
    let id = localStorage.getItem(DEVICE_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(DEVICE_KEY, id);
    }
    return id;
  } catch {
    return crypto.randomUUID(); // 저장소를 못 쓰는 환경: 이번 접속 동안만 유지
  }
}

// 설정이 없으면 null 로 두고, UI 에서 안내 문구를 보여줍니다.
// 로그인은 쓰지 않고, 모든 요청(DB·스토리지)에 기기 id 헤더를 실어 보낸다.
export const supabase = isSupabaseConfigured
  ? createClient(url, anonKey, {
      global: { headers: { 'x-device-id': getDeviceId() } },
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    })
  : null;
