const ts = require('typescript');
const fs = require('fs'),path=require('path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname, '..'), cache=new Map();
function load(file){
 file=path.resolve(file);if(cache.has(file))return cache.get(file).exports;
 const m={exports:{}};cache.set(file,m);
 const source=fs.readFileSync(file,'utf8');
 const result=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX},reportDiagnostics:true,fileName:file});
 const errors=(result.diagnostics||[]).filter(d=>d.category===ts.DiagnosticCategory.Error);assert.equal(errors.length,0,JSON.stringify(errors));
 new Function('require','module','exports',result.outputText)((name)=>{
  if(name==='server-only')return {};
  if(name.startsWith('@/'))return load(path.join(root,name.slice(2))+'.ts');
  if(name.startsWith('.')) { const base=path.resolve(path.dirname(file),name); return load(fs.existsSync(base+'.ts') ? base+'.ts' : base+'.tsx'); }
  return require(name);
 },m,m.exports);return m.exports;
}
const engine=load(root+'/lib/jeevansutra/compatibility-engine.ts');
const contract=load(root+'/lib/jeevansutra/compatibility-contract.ts');
const input={self:{name:'Akhand Singh Rathore',dob:'29/01/1986'},other:{name:'Shiny Dixit',dob:'05/12/1991'},kind:'Love & Marriage',relationship:'Partners',selfRole:'Partner',otherRole:'Partner',priorities:[]};
const f=engine.calculateCompatibility(input);
assert.deepEqual(f.combined,{1:6,2:3,3:0,4:0,5:2,6:1,7:0,8:1,9:5});
assert.equal(f.a.mulank.final,2);assert.equal(f.a.bhagyank.final,9);assert.equal(f.b.mulank.final,5);assert.equal(f.b.bhagyank.final,1);
assert.equal(f.a.nameNumber.compoundTotal,61);assert.equal(f.b.nameNumber.compoundTotal,30);
assert.equal(f.lines.find(x=>x.id==='silver_258').source,'together');
assert.equal(f.lines.find(x=>x.id==='column_951').source,'person_b');
assert.equal(f.lines.find(x=>x.id==='row_816').source,'person_a');
assert.equal(f.lines.find(x=>x.id==='golden_456').complete,false);
const project=load(root+'/lib/jeevansutra/compatibility-customer-result.ts').customerResult;
for(const kind of contract.compatibilityKinds){
 const out=engine.buildCompatibility({...input,kind,relationship:contract.relationships[kind][0]});
 assert.equal(out.standard.sections.length,5);assert.equal(out.practitioner.sections.length,6);
 assert.deepEqual(Object.keys(project({...out.standard,combined:f.combined,source:input,practitioner:out.practitioner})).sort(),['version','status','kind','relationship','relationshipContextVersion','roles','people','sections','limitation'].sort());
 assert.equal(JSON.stringify(out.standard).includes('mulank'),false);assert.equal(JSON.stringify(out.standard).includes('loShu'),false);
 const swapped=engine.calculateCompatibility({...input,self:input.other,other:input.self});assert.deepEqual(swapped.combined,f.combined);
}
assert.throws(()=>engine.calculateCompatibility({...input,other:{...input.other,dob:'31/02/1991'}}));
const old=load(root+'/lib/jeevansutra/compatibility-launch.ts').launchPreview;
const legacy=project(old('Personal Relationship Compatibility',input.self,{name:'Shiny Dixit',dob:''}));
assert.deepEqual(Object.keys(legacy.people[0]),['name']);assert.equal('action' in legacy,false);assert.equal('question' in legacy,false);
const release=load(root+'/lib/jeevansutra/compatibility-release.ts').compatibilityDraftEnabled;
process.env.JS_COMPATIBILITY_V2_DRAFT_ENABLED='true';process.env.VERCEL_ENV='production';assert.equal(release(),false);
process.env.VERCEL_ENV='preview';assert.equal(release(),true);delete process.env.JS_COMPATIBILITY_V2_DRAFT_ENABLED;assert.equal(release(),false);
assert.equal(contract.validRelationship('Family','Mother-in-law / daughter-in-law'),true);assert.equal(contract.validRelationship('Family','Partners'),false);
console.log('PASS: all source syntax, Akhand/Shiny arithmetic, eight lines, four categories, symmetry, invalid DOB, customer projection, legacy preservation, draft release gate.');

// Detailed launch report checks
const launchModule=load(root+"/lib/jeevansutra/compatibility-launch.ts");
const launchOptions=load(root+"/lib/jeevansutra/compatibility-launch-options.ts");
let detailedCases=0;
for(const kind of launchModule.launchKinds){
 for(const relationship of launchOptions.launchRelationships(kind)){
  const saved=launchModule.launchPreview(kind,input.self,input.other,relationship,true);
  const result=project(saved);
  assert.equal(result.kind,relationship);
  assert.equal(result.detailedSections.length,11);
  assert.ok(result.detailedSections.every(s=>s.title.trim() && s.text.trim() && !s.text.includes("undefined")));
  assert.deepEqual(project(JSON.parse(JSON.stringify(saved))),result);
  assert.deepEqual(Object.keys(result).sort(),["version","kind","people","observations","detailedSections","limitation"].sort());
  assert.ok(result.people.every(p=>Object.keys(p).length===1 && typeof p.name==="string"));
  detailedCases++;
 }
}
assert.equal(detailedCases,17);
assert.throws(()=>launchModule.launchPreview("Family Compatibility",input.self,input.other,"Business partners",true));
console.log("PASS: 17 detailed relationships, report sections, saved JSON reopening, customer field filtering and invalid relationship rejection.");

// Exercise the review builder and the actual customer-facing markup using synthetic people.
const {reviewChoices, rolesFor} = load(root + '/lib/jeevansutra/compatibility-review-choices.ts')
const {buildRelationshipReview, buildPersonalMarriageReview} = load(root + '/lib/jeevansutra/compatibility-personal-report.ts')
const React = require('react')
const render = require('react-dom/server').renderToStaticMarkup
const Review = load(root + '/components/website/compatibility-personal-report.tsx').CompatibilityPersonalReport
const sample = {self:{name:'Test Meera',dob:'12/03/1990'},other:{name:'Test Arun',dob:'05/02/1992'}}
const SavedReading = load(root + '/components/website/compatibility-reading.tsx').CompatibilityReading
let reviews = 0
for (const [kind, choices] of Object.entries(reviewChoices)) {
 for (const relationship of choices) {
  const roles = rolesFor(relationship)
  const details = {...sample,kind,relationship}
  const report = buildRelationshipReview(details,roles?.[0])
  const reverse = buildRelationshipReview({...details,self:sample.other,other:sample.self},roles?.[1])
  const cards = report.marriageComparison.characteristics
  assert.equal(cards.length, relationship === 'Professional contacts' ? 6 : 12)
  assert.equal(new Set(cards.map(c => c.title)).size,cards.length)
  assert.equal(report.marriageComparison.numbers.length,3)
  assert.equal(report.marriageGrid.lines.length,8)
  for (const [i,card] of cards.entries()) {
   assert.ok(card.discussionQuestion && card.betweenYou && card.gridBasis.first && card.gridBasis.second)
   assert.equal(card.firstPerspective,reverse.marriageComparison.characteristics[i].secondPerspective)
   assert.equal(card.secondPerspective,reverse.marriageComparison.characteristics[i].firstPerspective)
  }
  const gridHtml = render(React.createElement(Review,{report})).split('Which lines do you complete?')[0]
  const items = [...gridHtml.matchAll(/<article class="py-4">([\s\S]*?)<\/article>/g)]
  assert.equal(items.length,report.marriageGrid.cells.filter(cell => cell.joint > 1).length)
  for (const [,item] of items) {
   assert.match(item, /class="mt-3 leading-7">[^<]{35,}</)
   assert.match(item, /class="mt-3 rounded-xl[^"]*">[^<]+\?<\/p>/)
  }
  if (roles) assert.throws(() => buildRelationshipReview(details,'Unknown'))
  if (relationship === 'Considering marriage') assert.deepEqual(report,buildPersonalMarriageReview(details).report)
  const html = render(React.createElement(Review,{report}))
  assert.ok(html.includes('Test Meera') && html.includes('Test Arun') && html.includes('Your compatibility conclusion'))
  assert.doesNotMatch(html,/TSIA|12\/03\/1990|05\/02\/1992|undefined/)
  if (relationship !== 'Considering marriage') assert.doesNotMatch(html,/before marriage|married life/i)
  const stored = project(launchModule.launchPreview(
    launchModule.launchKinds.find(k => launchOptions.launchRelationships(k).includes(relationship)),
    sample.self, sample.other, relationship, true))
  for (const markup of [html, render(React.createElement(SavedReading,{reading:stored,sharedSurface:true}))]) {
   for (const label of ['What builds trust','What deserves attention','What you can do','What improvement looks like']) {
    assert.ok(markup.includes(label), relationship + ' missing ' + label)
   }
  }
  reviews++
 }
}
assert.equal(reviews,17)
assert.throws(() => buildRelationshipReview({...sample,kind:'Family',relationship:'Co-founders'}))
console.log('PASS: all 17 relationship reports render with named cards and swap correctly.')
