// CLOSE MODAL WHEN CLICKING OUTSIDE
window.onclick = function(event) {
    const modal = document.getElementById("courseModal");
    if (event.target === modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
};

// PRICE RANGE SLIDER
const range = document.getElementById("priceRange");
const price = document.getElementById("priceValue");

if (range && price) {
    range.addEventListener("input", function() {
        const value = range.value * 30;
        price.textContent = `€${value} / month`;
    });
}

// NAVBAR (HAMBURGER MENU)
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if (hamburger && navLinks) {
    hamburger.addEventListener("click", function() {
        navLinks.classList.toggle("show");
    });
}

// CLOSE MENU WHEN LINK IS CLICKED (MOBILE)
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(link => {
    link.addEventListener("click", function() {
        navLinks.classList.remove("show");
    });
});

// COURSE SEARCH
const search = document.getElementById("courseSearch");

if (search) {
    search.addEventListener("keyup", function() {
        const filter = search.value.toLowerCase();
        const courses = document.querySelectorAll(".course-card");

        courses.forEach(course => {
            const text = course.innerText.toLowerCase();
            course.style.display = text.includes(filter) ? "block" : "none";
        });
    });
}

// FORM VALIDATION
const form = document.getElementById("enrollForm");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("childName").value;
        const age = document.getElementById("age").value;
        const email = document.getElementById("email").value;

        const nameRegex = /^[A-Za-z ]+$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i; // allows longer TLDs

        if (!nameRegex.test(name)) {
            alert("Enter valid name");
            return;
        }

        if (age < 8 || age > 18) {
            alert("Age must be between 8 and 18");
            return;
        }

        if (!emailRegex.test(email)) {
            alert("Invalid email");
            return;
        }

        const msg = document.getElementById("formMsg");
        msg.style.display = "block";

        setTimeout(() => {
            msg.style.display = "none";
        }, 4000);

        form.reset();
    });
}

// COURSE DATA
const courseData = {
    scratch: {
        title: "Scratch",
        desc: "Kids learn programming by building games and animations.",
        img: "assets/images/scratch.png",
        topics: ["Sprites","Animations","Game logic","Loops"]
    },
    html: {
        title: "HTML & CSS",
        desc: "Learn to build beautiful websites.",
        img: "assets/images/html.png",
        topics: ["HTML Basics","Tables","Forms","Responsive Design"]
    },
    js: {
        title: "JavaScript",
        desc: "Make websites interactive.",
        img: "assets/images/js.png",
        topics: ["Variables","Functions","DOM","Events"]
    },
    python: {
        title: "Python",
        desc: "Programming logic and automation.",
        img: "assets/images/python.png",
        topics: ["Variables","Loops","Functions"]
    },
    ai: {
        title: "AI Basics",
        desc: "Introduction to Artificial Intelligence.",
        img: "assets/images/ai.png",
        topics: ["What is AI","Machine Learning"]
    },
    mobile: {
        title: "Mobile Apps",
        desc: "Create beginner mobile applications.",
        img: "assets/images/mobile.png",
        topics: ["App logic","UI design","Testing"]
    },
    php: {
        title: "PHP & MySQL",
        desc: "Create dynamic websites with PHP & MySQL.",
        img: "assets/images/php.png",
        topics: ["Crud","SQL","Database Management"]
    },
    wordpress: {
        title: "WordPress",
        desc: "Create websites with drag & drop, without coding.",
        img: "assets/images/wordpress.png",
        topics: ["Plugins","Themes","Page & Posts"]
    }
};

// OPEN COURSE MODAL
function openCourse(course) {
    const modal = document.getElementById("courseModal");
    const courseInfo = courseData[course];

    document.getElementById("modalTitle").innerText = courseInfo.title;
    document.getElementById("modalDesc").innerText = courseInfo.desc;
    document.getElementById("modalImage").src = courseInfo.img;

    const topics = document.getElementById("courseTopics");
    topics.innerHTML = "";
    topics.style.display = "none";

    courseInfo.topics.forEach(topic => {
        const li = document.createElement("li");
        li.textContent = topic;
        topics.appendChild(li);
    });

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

// CLOSE COURSE MODAL
function closeCourse() {
    document.getElementById("courseModal").style.display = "none";
    document.body.style.overflow = "auto";
}

// TOGGLE COURSE TOPICS
function toggleTopics() {
    const topics = document.getElementById("courseTopics");
    topics.style.display = topics.style.display === "block" ? "none" : "block";
}