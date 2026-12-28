const fs = require("node:fs")
const path = require("node:path")
const dir = __dirname
const read = name => fs.readFileSync(path.join(dir, name), "utf8")
const uri = name => "data:image/png;base64," + fs.readFileSync(path.join(dir, name)).toString("base64")
const css = read("sprites.css").replace(/url\((\w+).png\)/g, "var(--$1)")
const images = ["characters", "objects"].map(name => "--"+name+":url("+uri(name+".png")+")").join(";")
const page = read("preview.html").replace("../../../public/resume/Sarah_Bustinera_CV.pdf", uri("../../../public/resume/Sarah_Bustinera_CV.pdf").replace("image/png","application/pdf"))
  .replace(/(ui|sunset|computer|mountains)\.png/g, uri)
  .replace('<link rel="stylesheet" href="sprites.css">', () => "<style>:root{"+images+"}"+css+"</style>")
fs.writeFileSync(process.argv[2] || "Cozy-Preview.html", page)


