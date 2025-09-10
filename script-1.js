

// Define project data

const projects = [

	{

		title: "Project 1",

		description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",

		image: "project1.jpg"

	},

	{

		title: "Project 2",

		description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",

		image: "project2.jpg"

	},

	{

		title: "Project 3",

		description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",

		image: "project3.jpg"

	}

];

// Create project cards dynamically

const projectContainer = document.getElementById("projects");

projects.forEach(project => {

	const projectCard = document.createElement("div");

	projectCard.classList.add("project");

	projectCard.innerHTML = `

		<h2>${project.title}</h2>

		<img src="${project.image}" alt="${project.title}">

		<p>${project.description}</p>

	`;

	projectContainer.appendChild(projectCard);

});