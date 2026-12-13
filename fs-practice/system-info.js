const os = require("os");

console.log("Platform:", os.platform());
console.log("Architecture:", os.arch());
console.log("Hostname:", os.hostname());

const totalGB = (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2);
const freeGB = (os.freemem() / (1024 * 1024 * 1024)).toFixed(2);

console.log("Total RAM:", totalGB + " GB");
console.log("Free RAM:", freeGB + " GB");
console.log("CPU Cores:", os.cpus().length);
console.log("Uptime:", (os.uptime()/3600).toFixed(2) + " hours");
console.log("User Information:", os.userInfo()); 