
import { db } from "./firebase.js";

import {
    collection,
    getDocs,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

async function showBlogs() {

    const container = document.getElementById("publicBlogs");

    if (!container) return;

    container.innerHTML = `
        <div class="card">
            <h2>Loading Blogs...</h2>
        </div>
    `;

    try {

        const q = query(
            collection(db, "blogs"),
            orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(q);

        container.innerHTML = "";

        if (snapshot.empty) {

            container.innerHTML = `
                <div class="card">

                    <h2>No Blogs Available</h2>

                    <p>
                        Admin has not published any blogs yet.
                    </p>

                </div>
            `;

            return;
        }

        snapshot.forEach((doc) => {

            const blog = doc.data();

            const shortContent =
                blog.content.length > 250
                ? blog.content.substring(0, 250) + "..."
                : blog.content;

            container.innerHTML += `

                <div class="card blog-card">

                    <img
                    src="${blog.image}"
                    alt="${blog.title}"
                    class="blog-thumb">

                    <div class="blog-tag">

                        ${blog.category}

                    </div>

                    <h2>

                        ${blog.title}

                    </h2>

                    <p>

                        ${shortContent}

                    </p>

                    <div class="blog-meta">

                        📅 ${blog.date}

                    </div>

                    <button
                    class="read-btn"
                    onclick="showFullBlog('${doc.id}')">

                    Read More →

                    </button>

                </div>

            `;

        });

    }

    catch (error) {

        console.error(error);

        container.innerHTML = `

            <div class="card">

                <h2>Error Loading Blogs</h2>

                <p>

                    Unable to connect to Firebase.

                </p>

            </div>

        `;

    }

}



// ============================
// READ MORE
// ============================

window.showFullBlog = function(id){

    window.location.href =
    "blog-details.html?id=" + id;

};



// ============================
// AUTO LOAD
// ============================

document.addEventListener(

    "DOMContentLoaded",

    showBlogs

);