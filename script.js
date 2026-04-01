const posts = [
    {
        id: 1,
        title: "Getting Started with Web Development",
        date: "March 15, 2024",
        excerpt: "Learn the basics of HTML, CSS, and JavaScript to start your journey in web development...",
        content: `
            <h2>Introduction</h2>
            <p>Web development is an exciting field that combines creativity with technical skills.</p>
            <h2>HTML - The Structure</h2>
            <p>HTML defines the structure and content of your pages.</p>
            <h2>CSS - The Style</h2>
            <p>CSS controls colors, layouts, fonts, and animations.</p>
            <h2>JavaScript - The Interactivity</h2>
            <p>JavaScript handles user interactions and dynamic content.</p>
        `
    },
    {
        id: 2,
        title: "10 Tips for Better JavaScript",
        date: "March 20, 2024",
        excerpt: "Improve your JavaScript skills with these practical tips...",
        content: `
            <h2>1. Use const and let</h2>
            <p>Stop using var. Use const for values that won't change and let for variables that will.</p>
            <h2>2. Understand Arrow Functions</h2>
            <p>Arrow functions provide a concise syntax.</p>
            <h2>3. Master Array Methods</h2>
            <p>Learn map(), filter(), reduce(), and forEach().</p>
        `
    },
    {
        id: 3,
        title: "My Journey Learning Programming",
        date: "March 25, 2024",
        excerpt: "A personal story about starting from zero...",
        content: `
            <h2>How It All Started</h2>
            <p>I began my programming journey with no prior experience.</p>
            <h2>The First Steps</h2>
            <p>I started with HTML and CSS, building simple websites.</p>
            <h2>Learning JavaScript</h2>
            <p>JavaScript was harder but rewarding.</p>
        `
    }
];

function displayPosts() {
    const blogGrid = document.getElementById('blogGrid');
    if (!blogGrid) return;

    let html = '';
    for (let i = 0; i < posts.length; i++) {
        html += `
            <div class="blog-card" onclick="viewPost(${posts[i].id})">
                <div class="blog-card-content">
                    <h3>${posts[i].title}</h3>
                    <div class="date">${posts[i].date}</div>
                    <p class="excerpt">${posts[i].excerpt}</p>
                    <span class="read-more">Read more →</span>
                </div>
            </div>
        `;
    }
    blogGrid.innerHTML = html;
}

function viewPost(postId) {
    localStorage.setItem('currentPost', postId);
    window.location.href = 'post.html';
}

function displayPost() {
    const postId = localStorage.getItem('currentPost');
    if (!postId) {
        window.location.href = 'index.html';
        return;
    }

    let post = null;
    for (let i = 0; i < posts.length; i++) {
        if (posts[i].id == postId) {
            post = posts[i];
            break;
        }
    }

    if (!post) {
        window.location.href = 'index.html';
        return;
    }

    const postContent = document.getElementById('postContent');
    if (postContent) {
        postContent.innerHTML = `
            <h1>${post.title}</h1>
            <div class="post-date">${post.date}</div>
            <div class="post-content">${post.content}</div>
        `;
    }
}

if (window.location.pathname.includes('post.html')) {
    displayPost();
} else {
    displayPosts();
}
