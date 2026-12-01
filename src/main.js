import '@fontsource/gowun-dodum/400.css';
import '@fontsource/jua/400.css';
import './style.css';
import { initApp } from './app.js';

// 로그인 없이 바로 시작한다. 데이터는 기기(브라우저)별로 DB 에서 나뉜다.
initApp(document.querySelector('#app'));
