"use strict";var inputs=document.querySelectorAll("form input");inputs.forEach(function(e){var t=document.createElement("label");t.classList.add("field-label"),e.id||(e.id=e.name),t.htmlFor=e.id,t.textContent=e.name;var n=e.name[0].toUpperCase()+e.name.slice(1);e.placeholder=n,e.parentElement.prepend(t)});
//# sourceMappingURL=js_task_fix_form_DOM.2159bfaf.js.map
