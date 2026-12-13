import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { deleteAccountWithCredentials } from "./delete-account.mjs";
const config={supabaseUrl:"https://example.supabase.co",publishableKey:"sb_publishable_test",deleteAccountUrl:"https://example.supabase.co/functions/v1/delete-account",email:"buyer@example.com",password:"correct-password"};
const response=(status,body={})=>({ok:status>=200&&status<300,status,json:async()=>body});
test("verifies account credentials then immediately deletes the authenticated account",async()=>{
 const calls=[];
 const result=await deleteAccountWithCredentials({...config,fetchImpl:async(url,options)=>{calls.push({url:new URL(url),options});return calls.length===1?response(200,{access_token:"verified-access-token-123456789"}):response(200,{deleted:true});}});
 assert.deepEqual(result,{deleted:true});assert.equal(calls.length,2);
 assert.equal(calls[0].url.pathname,"/auth/v1/token");assert.equal(calls[0].url.searchParams.get("grant_type"),"password");
 assert.deepEqual(JSON.parse(calls[0].options.body),{email:config.email,password:config.password});
 assert.equal(calls[1].url.href,config.deleteAccountUrl);assert.equal(calls[1].options.headers.Authorization,"Bearer verified-access-token-123456789");
});
test("invalid credentials never reach account deletion",async()=>{
 let calls=0;await assert.rejects(deleteAccountWithCredentials({...config,fetchImpl:async()=>{calls++;return response(400,{error:"invalid_grant"});}}),/credentials_invalid/);assert.equal(calls,1);
});
test("rate limits and network failures are surfaced",async()=>{
 await assert.rejects(deleteAccountWithCredentials({...config,fetchImpl:async()=>response(429)}),/auth_rate_limited/);
 await assert.rejects(deleteAccountWithCredentials({...config,fetchImpl:async()=>{throw new Error("network unavailable");}}),/network unavailable/);
});
test("administrator protection is surfaced",async()=>{
 let calls=0;await assert.rejects(deleteAccountWithCredentials({...config,fetchImpl:async()=>++calls===1?response(200,{access_token:"verified-access-token-123456789"}):response(403,{code:"protected_account"})}),/protected_account/);
});
test("public form asks for email and password and has success status",async()=>{
 const page=await readFile(new URL("./index.html",import.meta.url),"utf8");
 assert.match(page,/id="email"[^>]*type="email"/);assert.match(page,/id="password"[^>]*type="password"/);
 assert.match(page,/id="send-request"[^>]*type="submit"/);assert.equal((page.match(/<input\b/g)||[]).length,2);assert.match(page,/id="deletion-success"/);
});
test("browser flow uses direct verification and does not persist credentials or tokens",async()=>{
 const app=await readFile(new URL("./app.js",import.meta.url),"utf8");
 assert.match(app,/deleteAccountWithCredentials/);assert.doesNotMatch(app,/requestDeletionMagicLink|confirmDeletionWithAccessToken|history\.replaceState/);
 assert.doesNotMatch(app,/localStorage\.setItem\([^\n]*(access_token|refresh_token|password)/i);
});
test("privacy policy documents direct localized deletion and retained anonymized order data",async()=>{
 const policy=await readFile(new URL("./privacy.html",import.meta.url),"utf8");
 const sections=[...policy.matchAll(/<section[^>]*data-section="deletion"[^>]*>([\s\S]*?)<\/section>/g)].map(m=>m[1]);
 assert.equal(sections.length,3);for(const section of sections){assert.match(section,/password|пароль/i);assert.match(section,/anonymi[sz]|знеособлен|обезлич/i);}
 assert.doesNotMatch(policy,/one-time link|одноразове посилання|одноразовую ссылку/i);
});
