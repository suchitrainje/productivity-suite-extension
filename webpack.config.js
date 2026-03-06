const path = require("path")

module.exports = {

mode:"production",

entry:{
popup:"./src/popup/popup.jsx",
options:"./src/options/options.jsx",
newtab:"./src/newtab/newtab.jsx"
},

output:{
path:path.resolve(__dirname,"dist"),
filename:"[name].js"
}

}