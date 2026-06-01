import { sendheader } from '../js/btn_header.js';
import { sendbanner, bindbanner } from '../js/banner.js';
import { sendlogodropdown,bindlogodropdown } from '../js/logo.js';
import { sendtypedropdown, bindsearch } from '../js/search_dropdown.js';
import { sendlocation, bindlocation } from '../js/location.js';
import {  sendsalary, bindsalary } from '../js/salary_dropdown.js';
import { sendbenefits, bindbenefits } from '../js/benifits_dropdown.js';
import { sendsort, bindsort } from '../js/sortby_dropdown.js';
import { sendtag, bindtag } from '../js/list_menu.js';
import { sendad } from '../js/jobad.js';
import { sendjob, bindjob  } from '../js/job_board.js';
import { sendfooter, bindfooter } from '../js/footer.js';
import { sendboxm } from '../js/message.js';

document.addEventListener("DOMContentLoaded", async () => {
// ========================================= 
//   function
// =========================================
const resbtn  = await fetch("../js/data/btn_headerdata.json");
const data = await resbtn.json();
const banner_res = await fetch("../js/data/banner_data.json");
const banner_data = await banner_res.json();
const logo_res = await fetch("../js/data/logo_data.json");
const logo_data = await logo_res.json();
const search_drop  = await fetch("../js/data/searchdropdown_data.json");
const search_data = await search_drop.json();
const location_res  = await fetch("../js/data/location_data.json");
const location_data = await location_res.json();
const salary_res  = await fetch("../js/data/salary_data.json");
const salary_data = await salary_res.json();
const benefits_res  = await fetch("../js/data/benifitsdropdown_data.json");
const benefits_data = await benefits_res.json();
const sort_res  = await fetch("../js/data/sortbydropdown_data.json");
const sort_data = await sort_res.json();
const tag_res  = await fetch("../js/data/listmenu_data.json");
const tag_data = await tag_res.json();
const ad_res  = await fetch("../js/data/jobad_data.json");
const ad_data = await ad_res.json();
const jobs_res  = await fetch("../js/data/jobboard_data.json");
const jobs_data = await jobs_res.json();
const footer_res  = await fetch("../js/data/footer_data.json");
const footer_data = await footer_res.json();
const boxms_res  = await fetch("../js/data/message_data.json");
const message_data = await boxms_res.json();
const allWhiteJobs = jobs_data.filter(job => job.cardclass === "featured-white");
const colorfulJobs = jobs_data.filter(job => job.cardclass !== "featured-white");
const firstList = [...colorfulJobs, ...allWhiteJobs.slice(0, 3)];
const secondList = allWhiteJobs.slice(3);

// =========================================
//   render dom
// =========================================
document.getElementById("subscribe-bar").innerHTML = sendfooter(footer_data);
document.getElementById("ad-section").innerHTML  = sendad(ad_data);
document.getElementById("job-list").innerHTML = sendjob(firstList);
document.getElementById("job-list-2").innerHTML = sendjob(secondList);
document.getElementById("box-7").innerHTML = sendtag(tag_data);
document.getElementById("short").innerHTML = sendsort(sort_data);
document.getElementById("benefitsdropdown").innerHTML = sendbenefits(benefits_data);
document.getElementById("salarydropdown").innerHTML = sendsalary(salary_data);
document.getElementById("locationDropdown").innerHTML = sendlocation(location_data);
document.getElementById("list-search").innerHTML = sendtypedropdown(search_data);
document.getElementById("logodropdown").innerHTML = sendlogodropdown(logo_data);
document.getElementById("container").innerHTML = sendheader(data);
document.getElementById("hiring-banner").innerHTML = sendbanner(banner_data);
document.getElementById("box-ms").innerHTML = sendboxm(message_data);

// =========================================
//   function
// =========================================
bindbanner();
bindlogodropdown();
bindsearch();
bindlocation();
bindsalary();
bindbenefits();
bindsort();
bindtag();
bindjob(); 
bindfooter();


});








