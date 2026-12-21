const opportunities = [
  {type:"整理",title:"公众号文章整理",desc:"把授权文章整理成主题索引和摘要，适合需要定期回顾内容的团队。",deliver:"交付 · 带原文链接的摘要表"},
  {type:"内容",title:"短视频解说稿",desc:"围绕一个问题查找可靠资料，写出适合口播的解说稿。",deliver:"交付 · 文稿、出处与修改记录"},
  {type:"内容",title:"视频分镜整理",desc:"将已有文稿拆成段落，标注画面建议、字幕与素材来源。",deliver:"交付 · 逐段分镜表"},
  {type:"整理",title:"会议纪要整理",desc:"在取得授权后，把记录整理为议题、结论和待办，人工核对人名与时间。",deliver:"交付 · 纪要与待办清单"},
  {type:"运营",title:"商品信息整理",desc:"按商家提供的资料整理商品属性和常见问题，核实信息后交付。",deliver:"交付 · 商品资料表与问答"},
  {type:"运营",title:"内容选题清单",desc:"围绕目标受众收集公开话题，记录来源、时效与切入角度。",deliver:"交付 · 选题表与来源链接"}
];
const tasks = ["选定一个具体服务方向","找到一份真实需求描述并核对范围","学习并记录完整工作流","用授权材料制作一份样品","检查事实、格式和素材授权","向潜在客户展示样品并确认验收","完成交付并记录耗时与返工"];
const cards = document.querySelector("#cards");
function showCards(filter="全部"){
  cards.replaceChildren();
  opportunities.filter(o=>filter==="全部"||o.type===filter).forEach(o=>{
    const el=document.createElement("article");el.className="card";
    for(const [tag,cls,txt] of [["span","tag",o.type],["h3","",o.title],["p","",o.desc],["p","deliver",o.deliver]]){
      const child=document.createElement(tag);child.className=cls;child.textContent=txt;el.append(child);
    }
    cards.append(el);
  });
}
document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll("[data-filter]").forEach(x=>{x.classList.toggle("selected",x===b);x.setAttribute("aria-pressed",String(x===b))});
  showCards(b.dataset.filter);
}));
showCards();
document.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter==="全部")));
let done={};
try{done=JSON.parse(localStorage.getItem("ai-guide-tasks")||"{}")}catch{}
function progress(){
  const n=tasks.filter((_,i)=>done[i]).length;
  document.querySelector("#progress-label").textContent="已完成 "+n+" / "+tasks.length;
  document.querySelector("#fill").style.width=(100*n/tasks.length)+"%";
}
tasks.forEach((t,i)=>{
  const label=document.createElement("label");label.className="task";
  const box=document.createElement("input");box.type="checkbox";box.checked=!!done[i];
  const span=document.createElement("span");span.textContent=t;
  box.addEventListener("change",()=>{done[i]=box.checked;try{localStorage.setItem("ai-guide-tasks",JSON.stringify(done))}catch{}progress()});
  label.append(box,span);document.querySelector("#tasks").append(label);
});
progress();
const links=[...document.querySelectorAll("nav a")];
const sections=links.map(a=>document.querySelector(a.getAttribute("href")));
function updateNav(){
  let current=sections[0];
  for(const section of sections){if(section.getBoundingClientRect().top<=145)current=section}
  links.forEach(a=>a.classList.toggle("active",a.hash==="#"+current.id));
}
window.addEventListener("scroll",updateNav,{passive:true});updateNav();
