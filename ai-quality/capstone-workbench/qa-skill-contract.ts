/** Small, deliberately limited JSON Schema validator for the bundled v1 skill contracts.
 * Valid structure and traceable evidence IDs are not proof that a QA claim is true. */
export type Schema = {
  $schema?: string;
  type?: 'object' | 'array' | 'string' | 'integer' | 'number' | 'boolean';
  const?: unknown; enum?: readonly unknown[];
  properties?: Record<string, Schema>; required?: readonly string[]; additionalProperties?: boolean;
  items?: Schema; minItems?: number; maxItems?: number; uniqueItems?: boolean;
  minLength?: number; maxLength?: number; pattern?: string; minimum?: number; maximum?: number;
};
export type ContractPair = { input: unknown; output: unknown };
export type SkillContract = {
  id: string; version: string; guidance: { en: string; vi: string };
  inputSchema: Schema; outputSchema: Schema;
  examples: { en: ContractPair; vi: ContractPair; blocked: ContractPair; blockedVi: ContractPair; negative: ContractPair & { error: string }; negativeVi: ContractPair & { error: string } };
};
export type ValidationIssue = { path: string; code: string };
const object = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const own = (value: object, key: string) => Object.prototype.hasOwnProperty.call(value, key);
export function validateSchema(schema: Schema, data: unknown, path: string, issues: ValidationIssue[]) {
  const fail = (code: string, at = path) => { if (issues.length < 100) issues.push({path:at,code}); };
  if (own(schema,'const') && data !== schema.const) fail('const');
  if (schema.enum && !schema.enum.some(value => value === data)) fail('enum');
  if (schema.type === 'object') {
    if (!object(data)) { fail('type'); return; }
    for (const key of schema.required ?? []) if (!own(data,key)) fail('required',path+'.'+key);
    for (const key of Object.keys(data)) {
      if (schema.properties && own(schema.properties,key)) validateSchema(schema.properties[key],data[key],path+'.'+key,issues);
      else if (schema.additionalProperties === false) fail('additional',path+'.'+key);
    }
  } else if (schema.type === 'array') {
    if (!Array.isArray(data)) { fail('type'); return; }
    if (data.length < (schema.minItems ?? 0) || data.length > (schema.maxItems ?? Infinity)) fail('length');
    if (schema.uniqueItems && new Set(data.map(value => JSON.stringify(value))).size !== data.length) fail('unique');
    // Only bundled schemas are accepted; stop at declared max even for oversized inputs.
    if (schema.items) data.slice(0,schema.maxItems ?? 100).forEach((value,i)=>validateSchema(schema.items!,value,path+'['+i+']',issues));
  } else if (schema.type === 'string') {
    if (typeof data !== 'string') { fail('type'); return; }
    if (data.trim().length < (schema.minLength ?? 0) || [...data].length > (schema.maxLength ?? Infinity)) fail('length');
    if (schema.pattern && !new RegExp(schema.pattern).test(data)) fail('pattern');
  } else if (schema.type === 'number' || schema.type === 'integer') {
    if (typeof data !== 'number' || !Number.isFinite(data) || (schema.type === 'integer' && !Number.isInteger(data))) { fail('type'); return; }
    if (data < (schema.minimum ?? -Infinity) || data > (schema.maximum ?? Infinity)) fail('range');
  } else if (schema.type === 'boolean' && typeof data !== 'boolean') fail('type');
}
export function validateSkillContract(contract: SkillContract, input: unknown, output: unknown): ValidationIssue[] {
  const issues: ValidationIssue[]=[];
  validateSchema(contract.inputSchema,input,'input',issues);
  validateSchema(contract.outputSchema,output,'output',issues);
  if (issues.length || !object(input) || !object(output)) return issues;
  const evidence=input.evidence as {id:string;fact:string}[];
  const records=output.records as {evidenceIds:string[]}[];
  const pending=output.pending as string[];
  const ids=new Set(evidence.map(e=>e.id));
  if(ids.size!==evidence.length) issues.push({path:'input.evidence',code:'duplicateEvidence'});
  records.forEach((record,i)=>record.evidenceIds.forEach((id,j)=>{
    if(!ids.has(id)) issues.push({path:'output.records['+i+'].evidenceIds['+j+']',code:'unknownEvidence'});
  }));
  if(output.status==='blocked' && (records.length!==0 || pending.length===0)) issues.push({path:'output.status',code:'blockedPolicy'});
  if(output.status==='draft' && (records.length===0 || evidence.length===0)) issues.push({path:'output.status',code:'draftPolicy'});
  return issues.slice(0,100);
}
export function validateSkillJson(contract: SkillContract, inputText: string, outputText: string): ValidationIssue[] {
  const issues: ValidationIssue[]=[];
  const parse=(value:string,path:string):unknown=>{
    if(value.length>20000) { issues.push({path,code:'tooLarge'}); return null; }
    try { return JSON.parse(value); } catch { issues.push({path,code:'json'}); return null; }
  };
  const input=parse(inputText,'input'), output=parse(outputText,'output');
  return issues.length ? issues : validateSkillContract(contract,input,output);
}
