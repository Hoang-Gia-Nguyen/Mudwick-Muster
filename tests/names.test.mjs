// The game is plain JavaScript, so a name used without its import only fails when that line runs. Catch it here.
import test from "node:test"; import assert from "node:assert/strict"; import ts from "typescript";
test("every name used in the game is defined or imported",()=>{
  const program=ts.createProgram(["proto/main.js"],{allowJs:true,checkJs:true,noEmit:true,skipLibCheck:true,target:ts.ScriptTarget.ES2023,module:ts.ModuleKind.ESNext,moduleResolution:ts.ModuleResolutionKind.Bundler,lib:["lib.es2023.d.ts","lib.dom.d.ts","lib.dom.iterable.d.ts"],types:[]});
  const missing=program.getSemanticDiagnostics().filter(d=>[2304,2305,2503,2552,2614,18004].includes(d.code)).map(d=>`${d.file?.fileName} ${ts.flattenDiagnosticMessageText(d.messageText," ")}`);
  assert(program.getSourceFiles().some(f=>f.fileName.endsWith("proto/stage.js"))); assert.deepEqual(missing,[]);
});
