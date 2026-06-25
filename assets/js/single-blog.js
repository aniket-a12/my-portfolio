function getBlogId() {

    const params =
    new URLSearchParams(
    window.location.search
    );

    return params.get("id");

}

function loadBlog() {

    const blogId =
    getBlogId();

    const blogs =

    JSON.parse(
    localStorage.getItem("blogs")
    ) || [];

    const blog =
    blogs.find(
    b => b.id == blogId
    );

    const container =
    document.getElementById(
    "singleBlog"
    );

    if (!blog) {

        container.innerHTML = `

        <h2>

        Blog Not Found

        </h2>

        `;

        return;

    }

    container.innerHTML = `

    <h1>

    ${blog.title}

    </h1>

    <p class="blog-meta">

    ${blog.category}
    |
    ${blog.date}

    </p>

    <div class="blog-content">

    ${blog.content}

    </div>

    `;

}

document.addEventListener(
"DOMContentLoaded",
loadBlog
);