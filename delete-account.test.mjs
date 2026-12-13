import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { submitDeletionRequest } from "./delete-account.mjs";
const config={supabaseUrl:"https://example.supabase.co",publishableKey:"sb_publishable_test",deletionRequestUrl:"https://example.supabase.co/functions/v1/account-deletion-request",email:"buyer@example.com"};
const response=(status,body={})=>({ok:status>=200&&status<300,status,json:async()=>body});
test("submits an email-only account deletion request",async()=>{
 let call;const result=await submitDeletionRequest({...config,fetchImpl:async(url,options)=>{call={url,options};return response(200,{received:true,requestId:"request-1"});}});
 assert.deepEqual(result,{received:true});assert.equal(call.url,config.deletionRequestUrl);
 assert.equal(call.options.method,"POST");assert.equal(call.options.headers.apikey,config.publishableKey);
 assert.deepEqual(JSON.parse(call.options.body),{email:config.email,requestType:"deletion",message:""});
});
test("invalid email and rate limit are shown as errors",async()=>{
 await assert.rejects(submitDeletionRequest({...config,fetchImpl:async()=>response(400,{code:"invalid_email"})}),/invalid_email/);
 await assert.rejects(submitDeletionRequest({...config,fetchImpl:async()=>response(429,{code:"too_many_requests"})}),/too_many_requests/);
});
test("server failures are surfaced",async()=>{await assert.rejects(submitDeletionRequest({...config,fetchImpl:async()=>response(503,{code:"request_store_unavailable"})}),/request_failed/);});
test("public page asks only for account email and confirms request receipt",async()=>{
 const page=await readFile(new URL("./index.html",import.meta.url),"utf8");
 assert.match(page,/id="email"[^>]*type="email"/);assert.doesNotMatch(page,/id="password"|type="password"/);
 assert.match(page,/id="send-request"[^>]*type="submit"/);assert.match(page,/id="deletion-success"/);
});
test("browser flow submits a request and does not claim immediate deletion",async()=>{
 const app=await readFile(new URL("./app.js",import.meta.url),"utf8");
 assert.match(app,/submitDeletionRequest/);assert.doesNotMatch(app,/deleteAccountWithCredentials|password|grant_type/);
 assert.match(app,/deletionSuccess:"Запит на видалення акаунта отримано/);
});
test("privacy policy describes an external deletion request and lawful retention",async()=>{
 const policy=await readFile(new URL("./privacy.html",import.meta.url),"utf8");
 const sections=[...policy.matchAll(/<section[^>]*data-section="deletion"[^>]*>([\s\S]*?)<\/section>/g)].map(m=>m[1]);
 assert.equal(sections.length,3);for(const section of sections){assert.match(section,/request|запит|запрос/i);assert.match(section,/anonymi[sz]|знеособлен|обезлич/i);}
});
