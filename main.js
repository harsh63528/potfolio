let projects=[
    {
        projectImage:'assets/images/thumbnails/potfolio.png',
        alt:'project screenshort',
        info:'potfolio',
        programming: 'Built with HTML, CSS, and  JS',
        liveDemo:'#',
        github:'https://github.com/harh236'
    }
]


let skills=[
    {
        skill:'HTML/CSS',
        percentage:'90%'
    },
    {
        skill:'Javascript',
        percentage:'80%'
    },
    {
        skill:'git/github',
        percentage:'90%'
    },
    {
        skill:'bootstrap',
        percentage:'60%'
    },
    {
        skill:'react js',
        percentage:'40%'
    },
]


let projectCard=document.querySelector('.project-grid');
let skillsSpace=document.querySelector('.skill-bars')
console.log(skillsSpace)


projects.forEach(items=>{
    projectCard.innerHTML+=`
    <div class="project-card">
        <img src="${items.projectImage}" alt="${items.alt}" />
        <h3>${items.info}</h3>
        <p>${items.programming}</p>
        <a href="${items.liveDemo}">Live Demo</a> | <a href="${items.github}">GitHub</a>
      </div>
    `
    
})

skills.forEach(items=>{
    skillsSpace.innerHTML+=`
    <div class="skill">
        <span>${items.skill}</span>
        <div class="bar"><div class="fill" style="width: ${items.percentage};"></div></div>
      </div>
    `

})