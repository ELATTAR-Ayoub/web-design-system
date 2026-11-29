import { compile } from "@tailwindcss/node";
import fs from "fs";
const css = fs.readFileSync("app/globals.css","utf8").replace(/@source[^;]*;/g,"");
const c = await compile(css, { base: process.cwd()+"/app", onDependency(){} });
const out = c.build(process.argv.slice(2));
const names = process.argv.slice(2);
for (const n of names) { const esc = n.replace(/[^a-zA-Z0-9-_]/g, m=>"\\"+m); const i = out.indexOf("."+esc); console.log(i<0?"MISSING":"ok", n); if(i>=0) console.log("   ", out.slice(i, i+400).split("\n").slice(0,4).join(" ")); }
