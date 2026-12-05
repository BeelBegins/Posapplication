// Local-only preview: existing UI/functions, in-memory sample amounts, no ERP connection.
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'src/renderer/renderer.ts'), 'utf8');
const ast = ts.createSourceFile('renderer.ts', source, ts.ScriptTarget.Latest, true);
const names = new Set(['paymentDisplayMoney','refreshPaymentSummary','renderPayments','renderPaymentMethods','addPayment','addExactAmount','completePaymentAllocation','closePaymentDialog','refreshCashTenderHint','nonCashOverpayMessage','maxCashTender','cashTenderLimitMessage','validateCashTenderRows','persistPayments','paidAmount','remainingAmount','money2','setCartText']);
const functions = ast.statements.filter(n => ts.isFunctionDeclaration(n) && n.name && names.has(n.name.text));
if (functions.length !== names.size) throw new Error('Payment preview source functions changed; review extraction.');
const start = source.indexOf("    if (paymentOpen) {");
const end = source.indexOf('      // The cart must not change under an open payment:',start);
const keyboard = source.slice(start,end).replace('    if (paymentOpen) {','');
const script = `
let paymentRows=[],changeDue=0,paymentEditIndex=null,selectedPaymentMethodIndex=0;
const paymentMethods=['Cash','Credit Card','JazzCash','Easypaisa','Bank Transfer','Debit Card'];
const paymentMethodTypes={'Cash':'Cash','Credit Card':'Bank','JazzCash':'Bank','Easypaisa':'Bank','Bank Transfer':'Bank','Debit Card':'Bank'};
const appliedBenefits={loyaltyPoints:120},PAYMENT_METHOD_GRID_COLUMNS=3,MAX_PKR_CASH_NOTE=5000;
const fbrTotalsView=()=>({grandTotal:6600,payable:6480,loyaltyAmount:120,giftVoucherAmount:0});
const payableAmount=()=>6480;
const isFoodPandaCreditPrepared=()=>false;
const focusCart=()=>document.querySelector('#cart-search').focus();
window.posAPI={savePaymentDraft:async()=>{}};
window.previewCompletions=0;
const finalizePaymentReady=async()=>{window.previewCompletions++;document.querySelector('#payment-ready-label').textContent='Preview complete — no bill submitted';};
${functions.map(n=>n.getText(ast)).join('\n')}
document.querySelectorAll('.app-screen').forEach(e=>e.hidden=true);
document.querySelector('#pos-screen').hidden=false;
const labels={'pos-branch':'Siezal Supermarket','pos-profile-name':'S5 Counter 1','pos-terminal':'Till 01','pos-cashier':'Sample cashier','pos-customer':'Loyalty customer','pos-server-status':'Preview','pos-sync-status':'Local only','pos-queue-status':'0','cart-item-count':'8','cart-quantity':'12','cart-grand-total':'6,600.00','cart-validation':'Local preview — no ERP connection','payment-profile':'S5 Counter 1'};
for(const [id,text] of Object.entries(labels))document.getElementById(id).textContent=text;
const openPreview=()=>{renderPaymentMethods();renderPayments();document.querySelector('#payment-dialog').showModal();document.querySelector('#payment-amount').focus();};
document.querySelector('#payment-back').onclick=closePaymentDialog;
document.querySelector('#payment-exact').onclick=()=>void addExactAmount();
document.querySelector('#payment-add').onclick=()=>void addPayment();
document.querySelector('#payment-complete').onclick=()=>void completePaymentAllocation();
document.querySelector('#payment-amount').oninput=refreshPaymentSummary;
document.querySelector('#open-payment').onclick=openPreview;
document.addEventListener('keydown',event=>{
 const paymentOpen=document.querySelector('#payment-dialog').open;
 if(event.key==='F6'){event.preventDefault();if(paymentOpen)void completePaymentAllocation();else openPreview();return;}
 if(!paymentOpen)return;
 ${keyboard}
},true);
window.previewSample=()=>{paymentRows=[{method:'Credit Card',amount:2000},{method:'Cash',amount:5000}];changeDue=520;document.querySelector('#payment-amount').value='';renderPayments();};
openPreview();
`;
const js=ts.transpileModule(script,{compilerOptions:{target:ts.ScriptTarget.ES2022}}).outputText;
let html=fs.readFileSync(path.join(root,'src/renderer/index.html'),'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');
html=html.replace('<link rel="stylesheet" href="styles.css" />','<style>'+fs.readFileSync(path.join(root,'src/renderer/styles.css'),'utf8')+'</style>');
html=html.replace('<html lang="en">','<html lang="en" data-theme="modern-blue">').replace('</body>','<script>'+js+'</script></body>');
const port=Number(process.env.PREVIEW_PORT||8926);
http.createServer((req,res)=>{res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'"});res.end(html);}).listen(port,'127.0.0.1',()=>console.log(`F6 local preview: http://127.0.0.1:${port} (sample data only; no ERP connection)`));
