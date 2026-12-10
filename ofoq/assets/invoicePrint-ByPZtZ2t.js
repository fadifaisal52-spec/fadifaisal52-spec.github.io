import{r as e}from"./rolldown-runtime-DUjHZjTj.js";import{c as t,i as n,u as r}from"./utils-D_CeCPRy.js";import{i}from"./customFields-DrfYTuxN.js";import{c as a,s as o}from"./transliterate-Dsg3rucc.js";var s=e({buildInvoiceQrText:()=>v});function c(e,t){let n=String(t||``).trim();if(n)return n;let r=String(e||``);if(!r||!/[\u0600-\u06FF]/.test(r))return``;let i=o(r);return i&&i!==r?i:``}function l(e,t){let n=String(t||``).trim();if(n)return n;let r=String(e||``);if(!r||!/[\u0600-\u06FF]/.test(r))return``;let i=a(r);return i&&i!==r?i:``}function u(...e){for(let t of e){if(t==null||t===``)continue;let e=Number(t);if(Number.isFinite(e))return e}return null}function d(e){let t=e||{},n=t.product||{},r=String(t.name??t.description??t.product_name??n.name??``).trim(),i=String(t.name_en??t.product_name_en??n.name_en??``).trim(),a=u(t.unit_price,t.price,t.sale_price,t.unitPrice)??0,o=u(t.discount,t.discount_amount)??0,s=u(t.tax_rate,t.taxRate,t.tax)??0,c=u(t.total,t.line_total,t.amount,t.lineTotal),l=u(t.qty,t.quantity,t.count,t.qty_ordered);l===null&&(l=c!==null&&a>0?c/a:1),l===0&&c!==null&&c>0&&(l=a>0?c/a:1);let d=l*a-o,f=d+d*s/100,p=c!==null&&c!==0?c:f;return{...t,name:r,description:String(t.description??r),name_en:i||void 0,qty:l,unit_price:a,price:a,discount:o,tax_rate:s,total:p,unit:t.unit?String(t.unit):void 0,size:t.size?String(t.size):void 0,barcode:t.barcode?String(t.barcode):n.barcode?String(n.barcode):void 0,sku:t.sku?String(t.sku):n.sku?String(n.sku):void 0}}function f(e){return(Array.isArray(e)?e:[]).map(d)}var p={cash:`نقدي`,card:`شبكة`,bank_transfer:`تحويل بنكي`,online:`أونلاين`,apple_pay:`Apple Pay`,google_pay:`Google Pay`,wallet:`محفظة رقمية`,credit:`آجل`,salary:`خصم من الراتب`,check:`شيك`,mixed:`مقسّم (كاش + شبكة)`},m={paid:`مدفوعة`,partial:`جزئية`,unpaid:`غير مدفوعة`},h={paid:`مدفوع`,partial:`مدفوع جزئيًا`,unpaid:`غير مدفوع`};function g(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function _(e,t=``){let r=Math.round((Number(e)||0)*100)/100;if(!isFinite(r))return``;let i=Math.floor(Math.abs(r)),a=Math.round((Math.abs(r)-i)*100),o=[``,`واحد`,`اثنان`,`ثلاثة`,`أربعة`,`خمسة`,`ستة`,`سبعة`,`ثمانية`,`تسعة`,`عشرة`,`أحد عشر`,`اثنا عشر`,`ثلاثة عشر`,`أربعة عشر`,`خمسة عشر`,`ستة عشر`,`سبعة عشر`,`ثمانية عشر`,`تسعة عشر`],s=[``,``,`عشرون`,`ثلاثون`,`أربعون`,`خمسون`,`ستون`,`سبعون`,`ثمانون`,`تسعون`],c=[``,`مائة`,`مائتان`,`ثلاثمائة`,`أربعمائة`,`خمسمائة`,`ستمائة`,`سبعمائة`,`ثمانمائة`,`تسعمائة`],l=e=>{let t=Math.floor(e/100),n=e%100,r=[];if(t&&r.push(c[t]),n){if(n<20)r.push(o[n]);else{let e=n%10,t=Math.floor(n/10);r.push(e?`${o[e]} و${s[t]}`:s[t])}}return r.join(` و`)},u=[[``,``,``],[`ألف`,`ألفان`,`آلاف`],[`مليون`,`مليونان`,`ملايين`],[`مليار`,`ملياران`,`مليارات`]],d;if(i===0)d=`صفر`;else{let e=[],t=i,n=0;for(;t>0&&n<u.length;){let r=t%1e3;if(r){let[t,i,a]=u[n];n===0?e.unshift(l(r)):r===1?e.unshift(t):r===2?e.unshift(i):r<=10?e.unshift(`${l(r)} ${a}`):e.unshift(`${l(r)} ${t}ًا`)}t=Math.floor(t/1e3),n++}d=e.join(` و`)}let f=`فقط ${d} ${n(t)}`.trim()+` لا غير`;return a>0&&(f+=` و${a} هللة`),(r<0?`سالب `:``)+f}function v(e){let t=[],r=e.kind===`sale`?`فاتورة بيع`:e.kind===`expense`?`سند صرف`:`فاتورة شراء`,i=e.kind===`sale`?`العميل`:e.kind===`expense`?`المستفيد / المورد`:`المورد`;return t.push(`${r} رقم: ${e.number||`—`}`),t.push(`التاريخ: ${e.date||`—`} | ${i}: ${e.party||`—`} | الفرع: ${e.branch||`—`}`),t.push(`الدفع: ${e.payment||`—`} | الحالة: ${e.status||`—`}`),t.push(`الأصناف:`),f(e.items).forEach((e,n)=>{let r=e.name||e.description||`—`,i=Number(e.qty)||0,a=Number(e.unit_price??e.price)||0,o=Number(e.total)||i*a;t.push(`${n+1}) ${r} × ${i} @ ${a} = ${o}`)}),t.push(`الإجمالي: ${Number(e.total)||0} | المدفوع: ${Number(e.paid)||0} | المتبقي: ${Number(e.remaining)||0} ${n(e.currency)}`),t.join(`
`)}function y(e,a){let o=e.kind===`sale`,s=e.kind===`expense`,u=(a.invoice_accent_color||`#0F172A`).trim(),d=/^#[0-9a-fA-F]{3,8}$/.test(u)?u:`#0F172A`,v=o?`فاتورة بيع`:s?`سند صرف`:`فاتورة شراء`,y=o?`SALES INVOICE`:s?`EXPENSE VOUCHER`:`PURCHASE INVOICE`,b=o?`العميل`:s?`المستفيد / المورد`:`المورد`,x=n(a.currency),S=Number(e.total)||0,C=Number(e.paid)||0,w=e.remaining==null?S-C:Number(e.remaining),T=Number(e.tax)||0,E=e.subtotal!=null&&Number(e.subtotal)!==0?Number(e.subtotal):S-T,D=String(a.print_template||`thermal`).toLowerCase(),O=D===`landscape`,k=O?9:6,A=O?6:3,j=O?k-1:5,M=e=>`<span class="num">${r(e,x)}</span>`,N=e=>`<span dir="ltr" style="unicode-bidi:isolate">${g(e)}</span>`,P=f(e.items),F=P.map((e,t)=>{let n=e.name||e.description||`—`,r=l(n,e.name_en),i=Number(e.qty)||0,a=Number(e.unit_price??e.price)||0,o=Number(e.discount)||0,s=Number(e.tax_rate)||0,c=Number(e.total)||i*a-o+(i*a-o)*s/100,u=[e.size,e.unit].filter(Boolean).join(` • `),d=`<span style="unicode-bidi:isolate">${g(n)}</span>${r?`<div dir="ltr" style="font-size:10px;color:#64748b;font-weight:400;text-align:right;unicode-bidi:isolate">${g(r)}</div>`:``}${u?`<div style="font-size:11px;color:#64748b;font-weight:400">${g(u)}</div>`:``}`;return O?`<tr class="item"><td style="text-align:center;color:#94a3b8;font-weight:800"><span dir="ltr" style="unicode-bidi:isolate">${t+1}</span></td><td style="font-weight:700">${d}</td><td style="text-align:center"><span dir="ltr" style="unicode-bidi:isolate">${g(e.barcode||e.sku||`—`)}</span></td><td style="text-align:center">${g(e.unit||`—`)}</td><td style="text-align:center;font-weight:800"><span dir="ltr" style="unicode-bidi:isolate">${i}</span></td><td style="text-align:center">${M(a)}</td><td style="text-align:center">${o?M(o):`—`}</td><td style="text-align:center"><span dir="ltr" style="unicode-bidi:isolate">${s?`${s}%`:`—`}</span></td><td style="text-align:center;font-weight:800">${M(c)}</td></tr>`:`<tr class="item"><td style="text-align:center;color:#94a3b8;font-weight:800"><span dir="ltr" style="unicode-bidi:isolate">${t+1}</span></td><td colspan="2" style="font-weight:700">${d}</td><td style="text-align:center;font-weight:800"><span dir="ltr" style="unicode-bidi:isolate">${i}</span></td><td style="text-align:center">${M(a)}</td><td style="text-align:center;font-weight:800">${M(c)}</td></tr>`}).join(``),I=i(e.custom_values),L=(e.extra_fields||[]).filter(e=>e.key?.trim()),R=Number(e.cash_amount)||(e.payment_method===`cash`?C:0),z=Number(e.card_amount)||(e.payment_method===`card`?C:0),B=(e.branch_name||``).trim(),V=B?`فرع: ${B}`:``,H=D===`thermal`?`@page { size: 80mm auto; margin: 2mm; }`:D===`a5`?`@page { size: A5; margin: 8mm 10mm; }`:O?`@page { size: A4 landscape; margin: 8mm 10mm; }`:`@page { size: A4; margin: 10mm 12mm; }`,U=D===`thermal`?`.wrap { max-width: 300px; margin: 0 auto; }`:O?`.wrap { max-width: 1060px; margin: 0 auto; }`:`.wrap { max-width: 780px; margin: 0 auto; }`,W=c(e.party_name),G=c(a.company_name);return`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><title>${v} ${g(e.number||``)}</title>
<style>
${H}
* { box-sizing: border-box; }
body { font-family: 'Cairo', 'Inter', sans-serif; color: #1e293b; margin: 0; background: #fff; direction: rtl; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.num { direction: ltr; unicode-bidi: isolate; white-space: nowrap; font-variant-numeric: tabular-nums; }
td.val, td.lbl, th, .doc-badge .n { unicode-bidi: isolate; }
${U}
.co-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 16px 18px; border-radius: 14px; background: linear-gradient(135deg, #0f172a, #334155); color: #fff; margin-bottom: 10px; }
.brand .name { font-size: 20px; font-weight: 800; }
.brand .sub { font-size: 11px; color: rgba(255,255,255,.78); margin-top: 3px; }
.doc-badge { text-align: end; }
.doc-badge .t { display: inline-block; padding: 6px 22px; border-radius: 20px; background: #fff; color: #0f172a; font-weight: 800; font-size: 15px; }
.doc-badge .n { font-size: 12px; color: rgba(255,255,255,.85); margin-top: 6px; font-weight: 700; }
table.doc { width: 100%; border-collapse: collapse; font-size: 12.5px; }
table.doc th, table.doc td { border: 1.5px solid #cbd5e1; padding: 8px 10px; }
table.doc .sec-title { background: ${d}; color: #fff; font-weight: 800; font-size: 13px; text-align: center; }
table.doc .lbl { background: #f1f5f9; font-weight: 800; color: #334155; white-space: nowrap; }
table.doc .val { font-weight: 700; }
table.doc thead th { background: ${d}; color: #fff; font-size: 12px; }
table.doc tr.item td { background: #fff; }
table.doc tr.item:nth-child(even) td { background: #f8fafc; }
table.doc tr.grand td { background: ${d}; color: #fff; font-weight: 800; font-size: 15px; }
table.doc tr.paidrow td { font-weight: 700; }
table.doc tr.due td { color: #dc2626; font-weight: 800; }
.status-pill { display: inline-block; padding: 1px 10px; border-radius: 10px; font-size: 11px; font-weight: 800; background: ${e.status===`paid`?`#dcfce7; color: #15803d`:e.status===`partial`?`#fef3c7; color: #b45309`:`#fee2e2; color: #b91c1c`}; }
.note-box { background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 10px 12px; margin: 0 0 10px; font-size: 12px; white-space: pre-wrap; word-break: break-word; }
.qr-row { display: flex; gap: 16px; align-items: center; justify-content: center; margin-top: 14px; }
.qr-box { text-align: center; }
.qr-box img { width: 120px; height: 120px; border: 1px solid #e2e8f0; border-radius: 10px; padding: 4px; background: #fff; }
.qr-box .cap { font-size: 11px; font-weight: 700; color: #64748b; margin-top: 4px; }
.sigs { margin-top: 40px; display: flex; justify-content: space-between; gap: 28px; }
.sig { flex: 1; text-align: center; font-size: 12px; color: #64748b; }
.sig div { border-top: 1.5px solid ${d}; padding-top: 6px; font-weight: 700; }
.footer { margin-top: 16px; text-align: center; font-size: 11px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 8px; }
</style></head><body><div class="wrap">
<div class="co-head">
<div class="brand">
${a.logo_url&&a.invoice_show_logo!==!1?`<img src="${g(a.logo_url)}" alt="" style="width:64px;height:64px;border-radius:14px;object-fit:cover;background:#fff;flex-shrink:0" />`:``}
<div style="flex:1;min-width:0">
<div class="name">${g(a.company_name||v)}${G?`<div dir="ltr" style="font-size:12px;font-weight:400;color:rgba(255,255,255,.75);text-align:right">${g(G)}</div>`:``}</div>
<div class="sub">${g([V,a.address,a.phone?`هاتف: ${a.phone}`:``,a.vat_no?`سجل/ضريبي: ${a.vat_no}`:``].filter(Boolean).join(` • `)||t(e.date))}</div>
</div>
</div>
<div class="doc-badge"><span class="t">${v}</span><div dir="ltr" style="font-size:10px;color:rgba(255,255,255,.7);font-weight:700">${y}</div><div class="n">رقم: ${N(e.number||`—`)}</div></div>
</div>
${e.header_text||a.invoice_header_text?`<div class="note-box">${g(e.header_text||a.invoice_header_text||``)}</div>`:``}
<table class="doc">
<tr><td colspan="${k}" class="sec-title">${v} رقم ${g(e.number||`—`)} <span dir="ltr" style="font-size:10px;font-weight:400;opacity:.8">${s?`EXPENSE`:o?`SALES`:`PURCHASE`} • ITEMS ${P.length}</span></td></tr>
<tr><td class="lbl">${s?`رقم السند`:`رقم الفاتورة`}</td><td class="val">${N(e.number||`—`)}</td><td class="lbl">التاريخ${e.due_date?` / الاستحقاق`:``}</td><td class="val" colspan="${A}">${t(e.date)}${e.due_date?` / ${t(e.due_date)}`:``}</td></tr>
<tr><td class="lbl">${b}</td><td class="val">${g(e.party_name||(s?`—`:`عميل نقدي`))}${W?`<div dir="ltr" style="font-size:10px;color:#64748b;font-weight:400;text-align:right">${g(W)}</div>`:``}</td><td class="lbl">الفرع</td><td class="val" colspan="${A}">${g(e.branch_name||`—`)}</td></tr>
${s&&(e.category||e.reference_no)?`<tr><td class="lbl">الفئة</td><td class="val">${g(e.category||`—`)}</td><td class="lbl">المرجع</td><td class="val" colspan="${A}">${g(e.reference_no||`—`)}</td></tr>`:``}
<tr><td class="lbl">الدفع</td><td class="val">${g(p[e.payment_method||``]||e.payment_method||`—`)}${R||z?` (كاش: ${M(R)} • شبكة: ${M(z)})`:``}</td><td class="lbl">الحالة</td><td class="val" colspan="${A}"><span class="status-pill">${(s?h:m)[e.status||``]||e.status||`—`}</span></td></tr>
<tr><td colspan="${k}" class="sec-title">الأصناف <span dir="ltr" style="font-size:10px;font-weight:400;opacity:.8">ITEMS (${P.length})</span></td></tr>
${O?`<tr><th style="width:32px">م</th><th>الصنف</th><th>باركود</th><th>الوحدة</th><th>الكمية</th><th>السعر</th><th>الخصم</th><th>الضريبة</th><th>الإجمالي</th></tr>`:`<tr><th style="width:36px">م</th><th colspan="2">الصنف</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th></tr>`}
<tbody>${F||`<tr><td colspan="${k}" style="text-align:center;color:#94a3b8">لا توجد أصناف</td></tr>`}</tbody>
${s&&T>0?`<tr><td colspan="${k-2}">المجموع قبل الضريبة</td><td colspan="2">${M(E)}</td></tr><tr><td colspan="${k-2}">الضريبة</td><td colspan="2">${M(T)}</td></tr>`:``}
<tr class="grand"><td colspan="${k-2}">الإجمالي</td><td colspan="2">${M(S)}</td></tr>
<tr class="paidrow"><td colspan="${k-2}">المدفوع</td><td colspan="2">${M(C)}</td></tr>
<tr class="due"><td colspan="${k-2}">المتبقي</td><td colspan="2">${M(w)}</td></tr>
<tr><td class="lbl">المبلغ كتابة</td><td class="val" colspan="${j}">${g(_(S,x))}</td></tr>
${e.notes?`<tr><td class="lbl">ملاحظات</td><td class="val" colspan="${j}">${g(e.notes)}</td></tr>`:``}
${e.terms_text||a.invoice_terms_text?`<tr><td class="lbl">الشروط</td><td class="val" colspan="${j}">${g(e.terms_text||a.invoice_terms_text||``)}</td></tr>`:``}
${I.length?`<tr><td class="lbl">إضافي</td><td class="val" colspan="${j}">${I.map(({label:e,value:t})=>`${g(e)}: ${g(t)}`).join(` • `)}</td></tr>`:``}
${L.length?`<tr><td class="lbl">إضافي</td><td class="val" colspan="${j}">${L.map(e=>`${g(e.key)}: ${g(e.value)}`).join(` • `)}</td></tr>`:``}
${a.invoice_show_bank_details?`<tr><td class="lbl">البنك</td><td class="val" colspan="${j}">الحساب البنكي: ${g(a.phone||`—`)}</td></tr>`:``}
</table>
<div class="qr-row">
${e.contentQrDataUrl?`<div class="qr-box"><img src="${e.contentQrDataUrl}" alt="QR" /><div class="cap">امسح لعرض الأصناف والبيانات</div></div>`:``}
${e.qrDataUrl?`<div class="qr-box"><img src="${e.qrDataUrl}" alt="ZATCA QR" /><div class="cap">فواتير ZATCA</div></div>`:``}
</div>
${a.invoice_show_signature===!1?``:`<div class="sigs"><div class="sig"><div>المُعدّ</div></div><div class="sig"><div>المعتمد</div></div><div class="sig"><div>المستلم</div></div></div>`}
${e.footer_text||a.invoice_footer_text?`<div class="footer">${g(e.footer_text||a.invoice_footer_text||``)}</div>`:`<div class="footer">قالب: ${O?`A4 عرضي`:D===`thermal`?`حراري`:D.toUpperCase()} • ${g(a.company_name||``)}</div>`}
</div></body></html>`}function b(e,t){let n=window.open(``,`_blank`);n?(n.document.write(e),n.document.close(),setTimeout(()=>n.print(),500)):t?.()}export{f as a,d as i,s as n,b as o,l as r,y as t};