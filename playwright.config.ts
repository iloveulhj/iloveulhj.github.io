import {defineConfig} from '@playwright/test';
export default defineConfig({
 use:{baseURL:'http://127.0.0.1:4329',launchOptions:{executablePath:process.env.CHROME_PATH}},
 webServer:{command:'python3 -m http.server 4329 --bind 127.0.0.1 --directory dist',url:'http://127.0.0.1:4329'},
 projects:[{name:'desktop',use:{viewport:{width:1440,height:900}}},{name:'mobile',use:{viewport:{width:390,height:844}}}]
});
