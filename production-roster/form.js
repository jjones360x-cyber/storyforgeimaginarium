// Dedicated AI Filmmakers Guild intake deployment.
const ROSTER_ENDPOINT = 'https://script.google.com/macros/s/AKfycbw5js4-xFwaNO2sU8Nt-skktaVpwBer9tM7NZHRkOCz00h3AyivbbQFZLfNH3p7kI-Szw/exec';
const form = document.getElementById('roster-form');
const button = document.getElementById('submit-roster');
const statusBox = document.getElementById('form-status');
let submissionId = crypto.randomUUID();
if (ROSTER_ENDPOINT) {button.disabled=false;statusBox.textContent='Applications are open for future paid project shortlists.';}
form.addEventListener('submit', async event => {
 event.preventDefault();
 if (!ROSTER_ENDPOINT || button.disabled) return;
 updateRuntime();
 if (!form.reportValidity()) return;
 button.disabled=true;button.textContent='Saving application…';
 const data=new URLSearchParams(new FormData(form));data.set('submission_id',submissionId);data.set('form_type','production_roster');
 try {
  const response=await fetch(ROSTER_ENDPOINT,{method:'POST',body:data});
  const result=await response.json();
  if(!response.ok || result.ok!==true || result.submission_id!==submissionId) throw new Error('Unconfirmed submission');
  statusBox.textContent='Application received. Your reference is '+submissionId+'. Thank you—we will contact you when a suitable project arises.';
  form.reset();submissionId=crypto.randomUUID();
 } catch(error) {statusBox.textContent='We could not confirm receipt. Your answers are still here. Please retry using this form. A retry will use the same reference to avoid duplicates.';}
 finally {button.disabled=false;button.textContent='Submit Guild application';statusBox.scrollIntoView({behavior:'smooth',block:'center'});}
});
form.addEventListener('input', event => {if(event.target.setCustomValidity) event.target.setCustomValidity('');});

function updateRuntime(){const fields=[1,2,3].map(n=>form.elements['project'+n+'_runtime']);const total=fields.reduce((s,f)=>s+(Number(f.value)||0),0);document.getElementById('runtime-total').textContent='Combined runtime: '+Math.floor(total/60)+' min '+total%60+' sec / 10 min required.';fields[2].setCustomValidity(total<600?'Your three projects must total at least 600 seconds (10 minutes).':'');}
form.addEventListener('input',updateRuntime);form.addEventListener('reset',()=>{document.getElementById('runtime-total').textContent='Combined runtime: 0 seconds / 600 required.';form.elements.project3_runtime.setCustomValidity('');});
