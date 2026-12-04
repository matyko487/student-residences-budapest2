import {roomDoc} from './firebase-config.js';
import {onSnapshot} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
const labels={0:['FULLY BOOKED','TELJESEN FOGLALT'],1:['1 bed available','1 szabad férőhely'],2:['2 beds available','2 szabad férőhely'],unknown:['Enquire for availability','Érdeklődj a foglaltságról']};
function render(data){for(let i=1;i<=4;i++){const el=document.querySelector(`#room-${i} .room-status`);if(!el)continue;const n=data?.[`room${i}`];const key=[0,1,2].includes(n)?n:'unknown';el.dataset.free=key;const card=el.closest('.room-card');card.querySelector('.room-inquiry').hidden=key===0;card.querySelector('.room-unavailable').hidden=key!==0;[el.dataset.en,el.dataset.hu]=labels[key];el.textContent=el.dataset[document.documentElement.lang==='hu'?'hu':'en'];}}
onSnapshot(roomDoc,{includeMetadataChanges:true},s=>render(s.metadata.fromCache?null:s.data()),()=>render(null));
