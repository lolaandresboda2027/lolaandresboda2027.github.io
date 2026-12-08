'use strict';
const form = document.getElementById('rsvp-demo');
const button = form.querySelector('button[type="submit"]');
const status = form.querySelector('.tb-success');
const endpoint = window.RSVP_ENDPOINT || '';
let pending = null;
let lastPayload = '';
let requestId = '';
if (endpoint) {
  button.textContent = 'Confirmar asistencia';
  document.getElementById('form-demo-note').textContent = 'Usaremos estos datos para organizar la boda y tener en cuenta tus necesidades.';
}
window.addEventListener('message', (event) => {
  if (!pending || !/^https:\/\/([a-z0-9-]+[-.])?script\.googleusercontent\.com$/.test(event.origin)) return;
  const data = event.data;
  if (!data || data.type !== 'boda-rsvp' || data.requestId !== pending.id) return;
  clearTimeout(pending.timer);
  pending.cleanup();
  pending = null;
  form.removeAttribute('aria-busy');
  status.hidden = false;
  if (data.ok === true) {
    button.textContent = 'Confirmación enviada';
    status.textContent = 'Respuesta guardada. ¡Gracias por confirmarlo!';
    form.querySelectorAll('input,select,textarea,button').forEach(el => {el.disabled = true;});
  } else {
    status.textContent = 'No hemos podido guardar la respuesta. Revisa los datos y vuelve a intentarlo.';
    button.disabled = false;
    button.textContent = 'Volver a intentar';
  }
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (pending) return;
  status.hidden = false;
  if (!endpoint) {
    status.textContent = 'Así se vería la confirmación. Esta prueba no ha enviado ningún dato.';
    return;
  }
  const values = Object.fromEntries(new FormData(form));
  const payload = JSON.stringify(values);
  if (payload !== lastPayload) {requestId = crypto.randomUUID();lastPayload = payload;}
  const frame = document.createElement('iframe');
  frame.name = 'rsvp-' + requestId;
  frame.hidden = true;
  frame.title = 'Envío de confirmación';
  const transport = document.createElement('form');
  transport.method = 'POST';transport.action = endpoint;transport.target = frame.name;transport.hidden = true;
  Object.entries({...values,requestId,origin:location.origin}).forEach(([name,value]) => {
    const input=document.createElement('input');input.type='hidden';input.name=name;input.value=value;transport.append(input);
  });
  document.body.append(frame,transport);
  const cleanup = () => {frame.remove();transport.remove();};
  pending = {id:requestId,cleanup,timer:setTimeout(() => {
    cleanup();pending=null;button.disabled=false;button.textContent='Volver a intentar';form.removeAttribute('aria-busy');
    status.textContent='No hemos podido comprobar si se ha guardado. Vuelve a intentarlo; no se duplicará el mismo envío.';
  },45000)};
  button.disabled=true;button.textContent='Guardando…';form.setAttribute('aria-busy','true');status.textContent='Estamos guardando tu respuesta…';
  transport.submit();
});
const partnerChoice = document.getElementById('pareja-select');
const partnerFields = document.getElementById('partner-fields');
const attendance = form.elements.asistencia;
function updatePartnerFields() {
  const attending = attendance.value !== 'No podré asistir';
  partnerChoice.disabled = !attending;
  ['autobus','alimentacion','talla_calzado'].forEach(name => {form.elements[name].disabled = !attending;});
  const show = attending && partnerChoice.value === 'si';
  partnerFields.hidden = !show;
  partnerFields.querySelectorAll('input, select').forEach(input => {input.disabled = !show;});
  document.getElementById('nombre-pareja').required = show;
}
partnerChoice.addEventListener('change', updatePartnerFields);
attendance.addEventListener('change', updatePartnerFields);
updatePartnerFields();
