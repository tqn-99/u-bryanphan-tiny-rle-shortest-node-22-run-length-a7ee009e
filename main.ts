let i="/input/",f=require("fs"),d=f.readdirSync(i)[0],e=(f.readFileSync(i+d)+"").split`
`;f.writeFileSync("/output/"+d.slice(0,-2)+"out",e.slice(1).map(s=>s.replace(/(.)\1*/g,s=>s.length+s[0])).join`
`)
