fetch('data.json')
    .then(response => {
        if (!response.ok) {
            throw new Error('ERROR');
        }
        return response.json();
    })
    .then(data => {
        const skillsUl = document.getElementById('skills-list');
        
        data.skills.forEach(skill => {
            const li = document.createElement('li');
            li.textContent = skill;
            skillsUl.appendChild(li);
        });

        const projectsUl = document.getElementById('projects-list');
        
        data.projects.forEach(project => {
            const li = document.createElement('li');
            li.textContent = project;
            projectsUl.appendChild(li);
        });
    })
    .catch(error => {
        console.error('ERROR: bląd podczas fetch:', error);
    });