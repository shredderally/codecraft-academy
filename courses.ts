export type Course = {
  id: string; slug: string; title: string; short: string; description: string;
  difficulty: string; skills: string[]; duration: string;
  outcomes: string[]; audience: string[]; curriculum: {title:string; lessons:string[]}[]; builds: string[]; faqs: {q:string;a:string}[];
};
export const BASE_PRICE_USD = 12;
export const COURSES: Course[] = [
  { id:'html-css', slug:'html-css-fundamentals', title:'HTML & CSS Fundamentals', short:'Learn website structure.', description:'Learn website structure. Understand HTML elements and CSS styling. Build your first responsive webpage.', difficulty:'Beginner', skills:['HTML5','CSS3','Responsive Layout','Flexbox','Grid'], duration:'Self-paced • ~6 hours',
    outcomes:['Understand how websites are structured','Write clean semantic HTML','Style pages with CSS','Build responsive layouts with Flexbox & Grid','Publish your first webpage'],
    audience:['Complete beginners','Students & job seekers','Small business owners who want their own site'],
    curriculum:[
      {title:'Module 1 — How Websites Work', lessons:['What is HTML & CSS?','Browsers, files & folders','Your first page']},
      {title:'Module 2 — HTML Essentials', lessons:['Headings, paragraphs & links','Images & lists','Semantic HTML']},
      {title:'Module 3 — CSS Basics', lessons:['Selectors & colours','Box model','Fonts & spacing']},
      {title:'Module 4 — Layout', lessons:['Flexbox','Grid','Responsive design']},
      {title:'Module 5 — Project', lessons:['Build a responsive landing page','Checklist & fixes']},
    ],
    builds:['Personal landing page','Responsive business page'],
    faqs:[{q:'Do I need coding experience?',a:'No. This course starts from zero.'},{q:'What device do I need?',a:'Any phone, tablet or laptop with a browser. No software install required.'}]
  },
  { id:'js', slug:'javascript-for-beginners', title:'JavaScript for Beginners', short:'Learn programming fundamentals.', description:'Learn programming fundamentals. Variables, functions, conditions and events. Add interactive features to websites.', difficulty:'Beginner', skills:['JavaScript','DOM','Events','Logic'], duration:'Self-paced • ~8 hours',
    outcomes:['Understand variables, data & functions','Use conditions & loops','Handle clicks & events','Manipulate the page with the DOM','Build interactive features'],
    audience:['HTML/CSS learners ready for interactivity','Beginners who want to think like programmers'],
    curriculum:[
      {title:'Module 1 — Thinking in Code', lessons:['What is JavaScript?','Variables & data types','Console & debugging']},
      {title:'Module 2 — Logic', lessons:['Conditions','Loops','Functions']},
      {title:'Module 3 — DOM & Events', lessons:['Selecting elements','Clicks & input','Changing content & styles']},
      {title:'Module 4 — Project', lessons:['Build an interactive to-do app','Fix common bugs']},
    ],
    builds:['Interactive to-do app','Image slider & FAQ accordion'],
    faqs:[{q:'Do I need HTML/CSS first?',a:'Basic HTML helps, but we recap what you need. Take HTML & CSS first if you are completely new.'},{q:'Is this enough to build real sites?',a:'Yes for interactive front-end features. Combine it with Complete Website Development for full sites.'}]
  },
  { id:'complete', slug:'complete-website-development', title:'Complete Website Development', short:'Combine HTML, CSS and JavaScript.', description:'Combine HTML, CSS and JavaScript. Build responsive websites from scratch. Complete a practical portfolio project.', difficulty:'Beginner to Intermediate', skills:['HTML','CSS','JavaScript','Portfolio Project'], duration:'Self-paced • ~10 hours',
    outcomes:['Plan a website from idea to launch','Build responsive sites from scratch','Add JavaScript interactivity','Complete a portfolio project','Prepare a site to share with clients or employers'],
    audience:['Learners who finished HTML/CSS + JS basics','Anyone who wants a finished portfolio piece'],
    curriculum:[
      {title:'Module 1 — Planning', lessons:['Pick a project','Wireframe on paper','File structure']},
      {title:'Module 2 — Build', lessons:['Header & hero','Sections & footer','Responsive fixes']},
      {title:'Module 3 — Interactivity', lessons:['Mobile menu','Forms & validation','Small animations']},
      {title:'Module 4 — Portfolio Project', lessons:['Build your full portfolio site','Final checklist & launch']},
    ],
    builds:['Complete portfolio website','Business website you can show clients'],
    faqs:[{q:'What will I have at the end?',a:'A finished portfolio website built by you, plus a completion checklist.'},{q:'Do I get a certificate?',a:'No accredited certificate is provided. You get a completion checklist and a real project to show.'}]
  },
];
export function getCourse(slug:string){ return COURSES.find(c=>c.slug===slug || c.id===slug); }
