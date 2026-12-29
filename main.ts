const fs=require("fs")
const[name]=fs.readdirSync("/input")
const bytes=fs.readFileSync("/input/"+name)
bytes.forEach((byte,i)=>{
  if((byte|32)>96&&(byte|32)<123)bytes[i]^=32
})
fs.writeFileSync("/output/"+name.replace(/in$/,"out"),bytes)
